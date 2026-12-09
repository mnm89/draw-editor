import {
  DefaultColorStyle,
  DefaultDashStyle,
  Editor,
  createShapeId,
  useEditor,
  useValue,
} from "@draw-editor/core";
import { useInstruments } from "./instruments-provider";
import { useEffect, useState } from "react";

const PX_PER_CM = 100;
const PX_PER_MM = 10;

function startPageDrag(
  editor: Editor,
  e: React.PointerEvent,
  onMove: (
    dx: number,
    dy: number,
    pagePt: { x: number; y: number },
    shiftKey: boolean,
  ) => void,
  onEnd?: () => void,
) {
  e.stopPropagation();
  (e.currentTarget as Element).setPointerCapture(e.pointerId);
  const startPt = editor.screenToPage({ x: e.clientX, y: e.clientY });

  const handleMove = (ev: PointerEvent) => {
    const pt = editor.screenToPage({ x: ev.clientX, y: ev.clientY });
    onMove(pt.x - startPt.x, pt.y - startPt.y, pt, ev.shiftKey);
  };

  const handleUp = () => {
    window.removeEventListener("pointermove", handleMove);
    window.removeEventListener("pointerup", handleUp);
    onEnd?.();
  };

  window.addEventListener("pointermove", handleMove);
  window.addEventListener("pointerup", handleUp);
}

function CloseBadge({
  x,
  y,
  onClose,
}: {
  x: number;
  y: number;
  onClose: () => void;
}) {
  return (
    <g
      onPointerDown={(e) => {
        e.stopPropagation();
        onClose();
      }}
      style={{ pointerEvents: "all", cursor: "pointer" }}
    >
      <circle cx={x} cy={y} r={16} fill="transparent" />
      <circle
        cx={x}
        cy={y}
        r={11}
        fill="#ef4444"
        stroke="#ffffff"
        strokeWidth={1.75}
      />
      <line
        x1={x - 3.5}
        y1={y - 3.5}
        x2={x + 3.5}
        y2={y + 3.5}
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <line
        x1={x + 3.5}
        y1={y - 3.5}
        x2={x - 3.5}
        y2={y + 3.5}
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </g>
  );
}

function RotateHandle({
  x,
  y,
  onPointerDown,
}: {
  x: number;
  y: number;
  onPointerDown: (e: React.PointerEvent) => void;
}) {
  return (
    <g
      onPointerDown={onPointerDown}
      style={{ pointerEvents: "all", cursor: "grab" }}
    >
      <circle cx={x} cy={y} r={16} fill="transparent" />
      <circle
        cx={x}
        cy={y}
        r={9}
        fill="#3b82f6"
        stroke="#ffffff"
        strokeWidth={2}
      />
    </g>
  );
}
const TEMP_ARC_FADE_MS = 1500;
export function SlideInstrumentsOverlay() {
  const editor = useEditor();
  const isDarkMode = useValue("isDarkMode", () => editor.user.getIsDarkMode(), [
    editor,
  ]);
  const {
    ruler,
    setRuler,
    protractor,
    setProtractor,
    setSquare,
    setSetSquare,
    compass,
    setCompass,
    tempArcs,
    setTempArcs,
  } = useInstruments();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (tempArcs.length === 0) return;

    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      setTempArcs((prev) =>
        prev.filter(
          (a) => !a.releasedAt || currentTime - a.releasedAt < TEMP_ARC_FADE_MS,
        ),
      );
    }, 50);

    return () => window.clearInterval(timer);
  }, [tempArcs.length]);

  const fg = isDarkMode ? "#f4f4f5" : "#18181b";
  const muted = isDarkMode ? "#a1a1aa" : "#52525b";

  return (
    <div
      style={{
        position: "absolute",
        zIndex: 10,
        left: 0,
        top: 0,
        pointerEvents: "none",
      }}
    >
      {/* Temporary preview arcs drawn by Compass in read-only mode */}
      {tempArcs.length > 0 && (
        <svg
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            overflow: "visible",
            pointerEvents: "none",
          }}
        >
          {tempArcs.map((arc) => {
            const absSweep = Math.abs(arc.sweepAngle);
            if (absSweep < 0.5) return null;
            const d =
              absSweep >= 358
                ? `M ${arc.cx - arc.r} ${arc.cy} A ${arc.r} ${arc.r} 0 1 0 ${arc.cx + arc.r} ${arc.cy} A ${arc.r} ${arc.r} 0 1 0 ${arc.cx - arc.r} ${arc.cy}`
                : (() => {
                    const sRad = (arc.startAngle * Math.PI) / 180;
                    const eRad =
                      ((arc.startAngle + arc.sweepAngle) * Math.PI) / 180;
                    const sx = arc.cx + arc.r * Math.cos(sRad);
                    const sy = arc.cy + arc.r * Math.sin(sRad);
                    const ex = arc.cx + arc.r * Math.cos(eRad);
                    const ey = arc.cy + arc.r * Math.sin(eRad);
                    return `M ${sx} ${sy} A ${arc.r} ${arc.r} 0 ${absSweep > 180 ? 1 : 0} ${arc.sweepAngle >= 0 ? 1 : 0} ${ex} ${ey}`;
                  })();
            const opacity = arc.releasedAt
              ? Math.max(0, 1 - (now - arc.releasedAt) / TEMP_ARC_FADE_MS)
              : 1;

            return (
              <path
                key={arc.id}
                d={d}
                fill="none"
                stroke="#ef4444"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={opacity}
              />
            );
          })}
        </svg>
      )}
      {/* 1. RULER */}
      {ruler &&
        (() => {
          const { x, y, w, h, rotation } = ruler;
          const totalMm = Math.floor(w / PX_PER_MM);
          const cmFontSize = Math.max(11, Math.min(20, h * 0.16));
          const cmTickH = h * 0.3;

          return (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
                transformOrigin: "0 0",
                pointerEvents: "none",
              }}
            >
              <svg width={w} height={h} style={{ overflow: "visible" }}>
                <g
                  onPointerDown={(e) => {
                    const startX = x;
                    const startY = y;
                    startPageDrag(editor, e, (dx, dy) => {
                      setRuler((prev) =>
                        prev
                          ? { ...prev, x: startX + dx, y: startY + dy }
                          : null,
                      );
                    });
                  }}
                  style={{ pointerEvents: "all", cursor: "move" }}
                >
                  <rect
                    width={w}
                    height={h}
                    rx={6}
                    fill={
                      isDarkMode
                        ? "rgba(39, 39, 42, 0.88)"
                        : "rgba(254, 249, 195, 0.90)"
                    }
                    stroke={
                      isDarkMode
                        ? "rgba(255,255,255,0.3)"
                        : "rgba(161, 98, 7, 0.5)"
                    }
                    strokeWidth={1.5}
                  />
                  {Array.from({ length: totalMm + 1 }, (_, mm) => {
                    const tx = mm * PX_PER_MM;
                    const isCm = mm % 10 === 0;
                    const isHalf = mm % 5 === 0 && !isCm;
                    const th = isCm
                      ? cmTickH
                      : isHalf
                        ? cmTickH * 0.65
                        : cmTickH * 0.4;
                    return (
                      <g key={mm}>
                        <line
                          x1={tx}
                          y1={0}
                          x2={tx}
                          y2={th}
                          stroke={fg}
                          strokeWidth={isCm ? 1.6 : 0.9}
                        />
                        {isCm && mm > 0 && tx < w - 24 && (
                          <text
                            x={tx}
                            y={cmTickH + cmFontSize + 2}
                            fontSize={cmFontSize}
                            fontWeight={600}
                            textAnchor="middle"
                            fill={fg}
                          >
                            {mm / 10}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text
                    x={12}
                    y={h - 10}
                    fontSize={12}
                    fontFamily="monospace"
                    fill={muted}
                  >
                    {(w / PX_PER_CM).toFixed(1)} cm ·{" "}
                    {(((rotation % 360) + 360) % 360).toFixed(1)}°
                  </text>
                </g>

                {/* Resize width handle on right edge */}
                <g
                  onPointerDown={(e) => {
                    const startW = w;
                    const rad = (rotation * Math.PI) / 180;
                    startPageDrag(editor, e, (dx, dy) => {
                      const along = dx * Math.cos(rad) + dy * Math.sin(rad);
                      setRuler((prev) =>
                        prev
                          ? {
                              ...prev,
                              w: Math.max(200, Math.min(1600, startW + along)),
                            }
                          : null,
                      );
                    });
                  }}
                  style={{ pointerEvents: "all", cursor: "ew-resize" }}
                >
                  <rect
                    x={w - 8}
                    y={h / 2 - 14}
                    width={16}
                    height={28}
                    rx={4}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                </g>

                {/* Rotate knob */}
                <RotateHandle
                  x={w / 2}
                  y={-22}
                  onPointerDown={(e) => {
                    startPageDrag(editor, e, (_dx, _dy, pt, shift) => {
                      let deg =
                        (Math.atan2(pt.y - y, pt.x - x) * 180) / Math.PI;
                      if (shift) deg = Math.round(deg / 15) * 15;
                      setRuler((prev) =>
                        prev ? { ...prev, rotation: deg } : null,
                      );
                    });
                  }}
                />

                <CloseBadge x={w - 16} y={16} onClose={() => setRuler(null)} />
              </svg>
            </div>
          );
        })()}

      {protractor &&
        (() => {
          const { cx, cy, r, rotation, armAngle } = protractor;
          const w = r * 2;
          const h = r;
          const armRad = (armAngle * Math.PI) / 180;
          const armX = r + (r - 6) * Math.cos(armRad);
          const armY = h - (r - 6) * Math.sin(armRad);
          const degreeFontSize = Math.max(10, Math.min(18, r * 0.055));

          return (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                transform: `translate(${cx - r}px, ${cy - h}px) rotate(${rotation}deg)`,
                transformOrigin: `${r}px ${h}px`,
                pointerEvents: "none",
              }}
            >
              <svg width={w} height={h} style={{ overflow: "visible" }}>
                <g
                  onPointerDown={(e) => {
                    const startCx = cx;
                    const startCy = cy;
                    startPageDrag(editor, e, (dx, dy) => {
                      setProtractor((prev) =>
                        prev
                          ? { ...prev, cx: startCx + dx, cy: startCy + dy }
                          : null,
                      );
                    });
                  }}
                  style={{ pointerEvents: "all", cursor: "move" }}
                >
                  <path
                    d={`M 0 ${h} A ${r} ${r} 0 0 1 ${w} ${h} Z`}
                    fill={
                      isDarkMode
                        ? "rgba(39, 39, 42, 0.82)"
                        : "rgba(224, 242, 254, 0.84)"
                    }
                    stroke={
                      isDarkMode
                        ? "rgba(255,255,255,0.35)"
                        : "rgba(2, 132, 199, 0.6)"
                    }
                    strokeWidth={1.5}
                  />
                  {Array.from({ length: 181 }, (_, deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const isTen = deg % 10 === 0;
                    const isFive = deg % 5 === 0 && !isTen;
                    const innerR = isTen ? r - 18 : isFive ? r - 12 : r - 7;

                    return (
                      <g key={deg}>
                        <line
                          x1={r + (r - 2) * Math.cos(Math.PI + rad)}
                          y1={h + (r - 2) * Math.sin(Math.PI + rad)}
                          x2={r + innerR * Math.cos(Math.PI + rad)}
                          y2={h + innerR * Math.sin(Math.PI + rad)}
                          stroke={fg}
                          strokeWidth={isTen ? 1.5 : 0.8}
                        />
                        {isTen && deg > 0 && deg < 180 && (
                          <text
                            x={r + (r - 30) * Math.cos(Math.PI + rad)}
                            y={h + (r - 30) * Math.sin(Math.PI + rad)}
                            fontSize={degreeFontSize}
                            fontWeight={600}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={muted}
                          >
                            {180 - deg}°
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text
                    x={r}
                    y={h - r * 0.45}
                    fontSize={Math.max(12, r * 0.065)}
                    fontFamily="monospace"
                    fontWeight={700}
                    textAnchor="middle"
                    fill={fg}
                  >
                    ∠ {armAngle.toFixed(1)}°
                  </text>
                </g>

                {/* Draggable angle arm */}
                <g
                  onPointerDown={(e) => {
                    const rotRad = (rotation * Math.PI) / 180;
                    startPageDrag(editor, e, (_dx, _dy, pt, shift) => {
                      const vx = pt.x - cx;
                      const vy = pt.y - cy;
                      const lx =
                        vx * Math.cos(-rotRad) - vy * Math.sin(-rotRad);
                      const ly =
                        vx * Math.sin(-rotRad) + vy * Math.cos(-rotRad);
                      let deg = (Math.atan2(-ly, lx) * 180) / Math.PI;
                      if (deg < -90) deg = 180;
                      else if (deg < 0) deg = 0;
                      deg = shift
                        ? Math.round(deg / 5) * 5
                        : Math.round(deg * 10) / 10;
                      setProtractor((prev) =>
                        prev ? { ...prev, armAngle: deg } : null,
                      );
                    });
                  }}
                  style={{ pointerEvents: "all", cursor: "grab" }}
                >
                  <line
                    x1={r}
                    y1={h}
                    x2={armX}
                    y2={armY}
                    stroke="transparent"
                    strokeWidth={16}
                  />
                  <line
                    x1={r}
                    y1={h}
                    x2={armX}
                    y2={armY}
                    stroke="#ef4444"
                    strokeWidth={2.5}
                  />
                  <circle
                    cx={r + (r - 22) * Math.cos(armRad)}
                    cy={h - (r - 22) * Math.sin(armRad)}
                    r={8}
                    fill="#ef4444"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                </g>

                {/* Rotate knob on right baseline */}
                <RotateHandle
                  x={w + 22}
                  y={h}
                  onPointerDown={(e) => {
                    startPageDrag(editor, e, (_dx, _dy, pt, shift) => {
                      let deg =
                        (Math.atan2(pt.y - cy, pt.x - cx) * 180) / Math.PI;
                      if (shift) deg = Math.round(deg / 15) * 15;
                      setProtractor((prev) =>
                        prev ? { ...prev, rotation: deg } : null,
                      );
                    });
                  }}
                />

                <CloseBadge x={r} y={-18} onClose={() => setProtractor(null)} />
              </svg>
            </div>
          );
        })()}

      {setSquare &&
        (() => {
          const { x, y, w, rotation, variant } = setSquare;
          const h = variant === "45-45-90" ? w : Math.round(w * Math.sqrt(3));
          const cmTick = Math.max(14, w * 0.045);
          const fontSize = Math.max(11, Math.min(18, w * 0.032));

          return (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
                transformOrigin: `0px ${h}px`,
                pointerEvents: "none",
              }}
            >
              <svg width={w} height={h} style={{ overflow: "visible" }}>
                <g
                  onPointerDown={(e) => {
                    const startX = x;
                    const startY = y;
                    startPageDrag(editor, e, (dx, dy) => {
                      setSetSquare((prev) =>
                        prev
                          ? { ...prev, x: startX + dx, y: startY + dy }
                          : null,
                      );
                    });
                  }}
                  onDoubleClick={() =>
                    setSetSquare((prev) =>
                      prev
                        ? {
                            ...prev,
                            variant:
                              prev.variant === "45-45-90"
                                ? "30-60-90"
                                : "45-45-90",
                          }
                        : null,
                    )
                  }
                  style={{ pointerEvents: "all", cursor: "move" }}
                >
                  <path
                    d={`M 0 0 L 0 ${h} L ${w} ${h} Z`}
                    fill={
                      isDarkMode
                        ? "rgba(39, 39, 42, 0.82)"
                        : "rgba(209, 250, 229, 0.84)"
                    }
                    stroke={
                      isDarkMode
                        ? "rgba(255,255,255,0.35)"
                        : "rgba(5, 150, 105, 0.6)"
                    }
                    strokeWidth={1.5}
                  />
                  {Array.from(
                    { length: Math.floor(w / PX_PER_MM) + 1 },
                    (_, mm) => {
                      const tx = mm * PX_PER_MM;
                      const isCm = mm % 10 === 0;
                      return (
                        <g key={mm}>
                          <line
                            x1={tx}
                            y1={h}
                            x2={tx}
                            y2={h - (isCm ? cmTick : cmTick * 0.45)}
                            stroke={fg}
                            strokeWidth={isCm ? 1.5 : 0.8}
                          />
                          {isCm && mm > 0 && tx < w - 28 && (
                            <text
                              x={tx}
                              y={h - cmTick - 4}
                              fontSize={fontSize}
                              fontWeight={600}
                              textAnchor="middle"
                              fill={fg}
                            >
                              {mm / 10}
                            </text>
                          )}
                        </g>
                      );
                    },
                  )}

                  <text
                    x={w * 0.25}
                    y={h * 0.72}
                    fontSize={fontSize}
                    fontFamily="monospace"
                    fontWeight={600}
                    fill={muted}
                  >
                    {variant}
                  </text>
                </g>

                <RotateHandle
                  x={w + 22}
                  y={h}
                  onPointerDown={(e) => {
                    const pivotX = x;
                    const pivotY = y + h;
                    startPageDrag(editor, e, (_dx, _dy, pt, shift) => {
                      let deg =
                        (Math.atan2(pt.y - pivotY, pt.x - pivotX) * 180) /
                        Math.PI;
                      if (shift) deg = Math.round(deg / 15) * 15;
                      setSetSquare((prev) =>
                        prev ? { ...prev, rotation: deg } : null,
                      );
                    });
                  }}
                />

                <CloseBadge x={16} y={24} onClose={() => setSetSquare(null)} />
              </svg>
            </div>
          );
        })()}

      {compass &&
        (() => {
          const { cx, cy, radius, armAngle } = compass;
          const rad = (armAngle * Math.PI) / 180;
          const px = cx + radius * Math.cos(rad);
          const py = cy + radius * Math.sin(rad);
          const collarX = cx + radius * 0.55 * Math.cos(rad);
          const collarY = cy + radius * 0.55 * Math.sin(rad);
          const apexX = (cx + px) / 2;
          const apexY = Math.min(cy, py) - Math.max(85, radius * 0.65);

          return (
            <svg
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                overflow: "visible",
                pointerEvents: "none",
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={
                  isDarkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.16)"
                }
                strokeWidth={1.2}
                strokeDasharray="4 4"
              />
              <line
                x1={cx}
                y1={cy}
                x2={px}
                y2={py}
                stroke="#3b82f6"
                strokeWidth={1.5}
                strokeDasharray="3 3"
              />

              <g
                onPointerDown={(e) => {
                  const startCx = cx;
                  const startCy = cy;
                  startPageDrag(editor, e, (dx, dy) => {
                    setCompass((prev) =>
                      prev
                        ? { ...prev, cx: startCx + dx, cy: startCy + dy }
                        : null,
                    );
                  });
                }}
                style={{ pointerEvents: "all", cursor: "move" }}
              >
                <polygon
                  points={`${apexX},${apexY} ${cx},${cy} ${px},${py}`}
                  fill="transparent"
                />
                <line
                  x1={apexX}
                  y1={apexY}
                  x2={cx}
                  y2={cy}
                  stroke={muted}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line
                  x1={apexX}
                  y1={apexY}
                  x2={px}
                  y2={py}
                  stroke={muted}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <circle cx={apexX} cy={apexY} r={8} fill={fg} />
                <circle cx={cx} cy={cy} r={14} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth={1.5}
                />
              </g>

              <g
                onPointerDown={(e) => {
                  startPageDrag(editor, e, (_dx, _dy, pt, shift) => {
                    let nextR = Math.hypot(pt.x - cx, pt.y - cy);
                    if (shift) nextR = Math.round(nextR / 10) * 10;
                    nextR = Math.min(Math.max(nextR, 30), 480);
                    setCompass((prev) =>
                      prev ? { ...prev, radius: Math.round(nextR) } : null,
                    );
                  });
                }}
                style={{ pointerEvents: "all", cursor: "ew-resize" }}
              >
                <circle cx={collarX} cy={collarY} r={15} fill="transparent" />
                <circle
                  cx={collarX}
                  cy={collarY}
                  r={7}
                  fill="#3b82f6"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </g>

              <g
                onPointerDown={(e) => {
                  const isReadonly = editor.getInstanceState().isReadonly;
                  const startAngle = armAngle;
                  let prevAngle = armAngle;
                  let sweep = 0;
                  const arcId = createShapeId();

                  if (!isReadonly) {
                    editor.createShape({
                      id: arcId,
                      type: "compass-arc",
                      x: 0,
                      y: 0,
                      props: {
                        cx,
                        cy,
                        r: radius,
                        startAngle,
                        sweepAngle: 0,
                        color: editor.getStyleForNextShape(DefaultColorStyle),
                        dash: editor.getStyleForNextShape(DefaultDashStyle),
                      },
                    });
                    const created = editor.getShape(arcId);
                    console.log({
                      created,
                      cx,
                      cy,
                      r: radius,
                      startAngle,
                      sweepAngle: 0,
                    });
                  } else {
                    setTempArcs((prev) => [
                      ...prev,
                      {
                        id: arcId,
                        cx,
                        cy,
                        r: radius,
                        startAngle,
                        sweepAngle: 0,
                      },
                    ]);
                  }

                  startPageDrag(
                    editor,
                    e,
                    (_dx, _dy, pt, shift) => {
                      let cur =
                        (Math.atan2(pt.y - cy, pt.x - cx) * 180) / Math.PI;
                      if (shift) cur = Math.round(cur / 5) * 5;
                      let delta = cur - prevAngle;
                      if (delta > 180) delta -= 360;
                      if (delta < -180) delta += 360;
                      sweep = Math.max(-360, Math.min(360, sweep + delta));
                      prevAngle = cur;

                      setCompass((prev) =>
                        prev ? { ...prev, armAngle: cur } : null,
                      );
                      if (!isReadonly) {
                        editor.updateShape({
                          id: arcId,
                          type: "compass-arc",
                          props: { sweepAngle: sweep },
                        });
                      } else {
                        setTempArcs((prev) =>
                          prev.map((a) =>
                            a.id === arcId ? { ...a, sweepAngle: sweep } : a,
                          ),
                        );
                      }
                    },
                    () => {
                      if (Math.abs(sweep) < 1) {
                        if (!isReadonly) editor.deleteShapes([arcId]);
                        else
                          setTempArcs((prev) =>
                            prev.filter((a) => a.id !== arcId),
                          );
                      } else if (isReadonly) {
                        setTempArcs((prev) =>
                          prev.map((a) =>
                            a.id === arcId
                              ? { ...a, releasedAt: Date.now() }
                              : a,
                          ),
                        );
                      }
                    },
                  );
                }}
                style={{ pointerEvents: "all", cursor: "crosshair" }}
              >
                <circle cx={px} cy={py} r={16} fill="transparent" />
                <circle
                  cx={px}
                  cy={py}
                  r={8}
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </g>

              <text
                x={cx}
                y={cy + 24}
                fontSize={13}
                fontFamily="monospace"
                fontWeight={700}
                textAnchor="middle"
                fill={fg}
              >
                r = {(radius / PX_PER_CM).toFixed(2)} cm
              </text>

              <CloseBadge
                x={apexX}
                y={apexY - 26}
                onClose={() => {
                  setCompass(null);
                  setTempArcs([]);
                }}
              />
            </svg>
          );
        })()}
    </div>
  );
}
