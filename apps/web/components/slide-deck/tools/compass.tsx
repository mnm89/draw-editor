import {
  BaseBoxShapeTool,
  BaseBoxShapeUtil,
  Circle2d,
  createShapeId,
  DefaultColorStyle,
  DefaultDashStyle,
  Editor,
  HTMLContainer,
  RecordProps,
  T,
  TLDefaultColorStyle,
  TLDefaultDashStyle,
  TLShape,
  TLUiToolItem,
  useValue,
} from "@draw-editor/core";
import { getShapeStrokeColor } from "../utils/colors";
import { InstrumentCloseButton } from "../instrument-close";

declare module "@draw-editor/core" {
  export interface TLGlobalShapePropsMap {
    // ...keep your existing formula, ruler, protractor, set-square entries
    compass: {
      w: number;
      h: number;
      radius: number; // Distance between needle and pencil in px (100px = 1cm)
      armAngle: number; // Current angle of the pencil leg in degrees [0, 360)
    };
    "compass-arc": {
      w: number;
      h: number;
      radius: number;
      startAngle: number; // Starting angle in degrees
      sweepAngle: number; // Signed sweep in degrees (-360 to +360)
      color: TLDefaultColorStyle;
      dash: TLDefaultDashStyle;
    };
  }
}

export type CompassShape = TLShape<"compass">;
export type CompassArcShape = TLShape<"compass-arc">;

const PX_PER_CM = 100;
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  sweepAngle: number,
): string {
  const absSweep = Math.abs(sweepAngle);
  if (absSweep < 0.5) return "";

  // Full circle when swept >= 358 degrees
  if (absSweep >= 358) {
    return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy}`;
  }

  const endAngle = startAngle + sweepAngle;
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = absSweep > 180 ? 1 : 0;
  const sweepFlag = sweepAngle >= 0 ? 1 : 0;

  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} ${sweepFlag} ${end.x} ${end.y}`;
}

export class CompassArcShapeUtil extends BaseBoxShapeUtil<CompassArcShape> {
  static override type = "compass-arc" as const;

  static override props: RecordProps<CompassArcShape> = {
    w: T.number,
    h: T.number,
    radius: T.number,
    startAngle: T.number,
    sweepAngle: T.number,
    color: DefaultColorStyle,
    dash: DefaultDashStyle,
  };

  override canResize() {
    return false;
  }

  override getDefaultProps(): CompassArcShape["props"] {
    return {
      w: 300,
      h: 300,
      radius: 150,
      startAngle: 0,
      sweepAngle: 90,
      color: "black",
      dash: "draw",
    };
  }

  override getIndicatorPath(shape: CompassArcShape): Path2D {
    const { w, h, startAngle, sweepAngle } = shape.props;
    const r = w / 2;
    const path = new Path2D();
    if (Math.abs(sweepAngle) >= 358) {
      path.arc(r, h / 2, r, 0, Math.PI * 2);
    } else {
      const startRad = (startAngle * Math.PI) / 180;
      const endRad = ((startAngle + sweepAngle) * Math.PI) / 180;
      path.arc(r, h / 2, r, startRad, endRad, sweepAngle < 0);
    }
    return path;
  }

  override component(shape: CompassArcShape) {
    const isDarkMode = useValue(
      "isDarkMode",
      () => this.editor.user.getIsDarkMode(),
      [this.editor],
    );
    const strokeColor = getShapeStrokeColor(shape.props.color, isDarkMode);
    const { w, h, startAngle, sweepAngle, dash } = shape.props;
    const r = w / 2;
    const d = describeArcPath(r, h / 2, r, startAngle, sweepAngle);

    const strokeDasharray =
      dash === "dashed" ? "10 8" : dash === "dotted" ? "2 6" : undefined;

    return (
      <HTMLContainer style={{ width: w, height: h, pointerEvents: "none" }}>
        <svg width={w} height={h} style={{ overflow: "visible" }}>
          {d && (
            <path
              d={d}
              fill="none"
              stroke={strokeColor}
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
            />
          )}
        </svg>
      </HTMLContainer>
    );
  }
}

export class CompassShapeUtil extends BaseBoxShapeUtil<CompassShape> {
  static override type = "compass" as const;

  static override props: RecordProps<CompassShape> = {
    w: T.number,
    h: T.number,
    radius: T.number,
    armAngle: T.number,
  };
  override hideResizeHandles() {
    return true;
  }
  override canResize() {
    return true;
  }

  override isAspectRatioLocked() {
    return true;
  }
  override getGeometry(shape: CompassShape) {
    const { w, h, radius } = shape.props;
    const r = Math.max(30, radius);
    return new Circle2d({
      x: w / 2 - r,
      y: h / 2 - r,
      radius: r,
      isFilled: true,
    });
  }

  override getDefaultProps(): CompassShape["props"] {
    return {
      w: 440,
      h: 440,
      radius: 150,
      armAngle: -35,
    };
  }

  // Keep radius synced when user resizes the compass box handles
  override onResize(shape: CompassShape, info: any) {
    const resized = super.onResize(shape, info);
    const nextW = resized.props?.w ?? shape.props.w;
    const maxAllowedR = nextW * 0.46;
    const clampedR = Math.min(Math.max(25, shape.props.radius), maxAllowedR);
    return {
      ...resized,
      props: {
        ...resized.props,
        radius: Math.round(clampedR),
      },
    };
  }

  override getIndicatorPath(shape: CompassShape): Path2D {
    const { w, h, radius } = shape.props;
    const path = new Path2D();
    path.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
    return path;
  }

  override component(shape: CompassShape) {
    const isDarkMode = useValue(
      "isDarkMode",
      () => this.editor.user.getIsDarkMode(),
      [this.editor],
    );
    const { w, h, radius, armAngle } = shape.props;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = w * 480;

    // Scale font & handle sizes proportionally to the compass size
    const labelFontSize = Math.max(12, Math.min(20, radius * 0.08));
    const handleRadius = Math.max(7, Math.min(12, w * 0.02));

    const rad = (armAngle * Math.PI) / 180;
    const pencilX = cx + radius * Math.cos(rad);
    const pencilY = cy + radius * Math.sin(rad);

    const collarR = Math.max(18, radius * 0.55);
    const collarX = cx + collarR * Math.cos(rad);
    const collarY = cy + collarR * Math.sin(rad);

    const perpRad = rad - Math.PI / 2;
    const apexHeight = Math.max(70, radius * 0.8);
    const apexX = (cx + pencilX) / 2 + apexHeight * Math.cos(perpRad) * 0.45;
    const apexY =
      (cy + pencilY) / 2 + apexHeight * Math.sin(perpRad) * 0.45 - w * 0.14;

    const fg = isDarkMode ? "#f4f4f5" : "#18181b";
    const legColor = isDarkMode ? "#a1a1aa" : "#52525b";
    const radiusCm = (radius / PX_PER_CM).toFixed(2);

    const handleRadiusPointerDown = (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);

      const onPointerMove = (moveEvent: PointerEvent) => {
        const pagePt = this.editor.screenToPage({
          x: moveEvent.clientX,
          y: moveEvent.clientY,
        });
        const localPt = this.editor.getPointInShapeSpace(shape, pagePt);
        let nextR = Math.hypot(localPt.x - cx, localPt.y - cy);
        if (moveEvent.shiftKey) nextR = Math.round(nextR / 10) * 10;
        nextR = Math.min(Math.max(nextR, 25), maxR);

        this.editor.updateShape<CompassShape>({
          id: shape.id,
          type: "compass",
          props: { radius: Math.round(nextR) },
        });
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    };

    const handleSweepPointerDown = (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);

      const needlePagePt = this.editor
        .getShapePageTransform(shape)
        .applyToPoint({ x: cx, y: cy });
      const startAngle = armAngle;
      let prevAngle = armAngle;
      let cumulativeSweep = 0;

      const arcId = createShapeId();
      const activeColor = this.editor.getStyleForNextShape(DefaultColorStyle);
      const activeDash = this.editor.getStyleForNextShape(DefaultDashStyle);

      this.editor.createShape<CompassArcShape>({
        id: arcId,
        type: "compass-arc",
        x: needlePagePt.x - radius,
        y: needlePagePt.y - radius,
        props: {
          w: radius * 2,
          h: radius * 2,
          radius,
          startAngle,
          sweepAngle: 0,
          color: activeColor,
          dash: activeDash,
        },
      });

      const onPointerMove = (moveEvent: PointerEvent) => {
        const pagePt = this.editor.screenToPage({
          x: moveEvent.clientX,
          y: moveEvent.clientY,
        });
        const localPt = this.editor.getPointInShapeSpace(shape, pagePt);
        let currentAngle =
          (Math.atan2(localPt.y - cy, localPt.x - cx) * 180) / Math.PI;
        if (moveEvent.shiftKey) currentAngle = Math.round(currentAngle / 5) * 5;

        let delta = currentAngle - prevAngle;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;

        cumulativeSweep = Math.max(
          -360,
          Math.min(360, cumulativeSweep + delta),
        );
        prevAngle = currentAngle;

        this.editor.updateShapes([
          { id: shape.id, type: "compass", props: { armAngle: currentAngle } },
          {
            id: arcId,
            type: "compass-arc",
            props: { sweepAngle: cumulativeSweep },
          },
        ]);
      };

      const onPointerUp = () => {
        if (Math.abs(cumulativeSweep) < 1) {
          this.editor.deleteShapes([arcId]);
        }
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    };

    return (
      <HTMLContainer style={{ width: w, height: h, pointerEvents: "none" }}>
        <svg width={w} height={h} style={{ overflow: "visible" }}>
          <InstrumentCloseButton
            x={apexX}
            y={apexY - handleRadius * 2.4 - 16}
            onClose={() => this.editor.deleteShapes([shape.id])}
          />
          {/* Guide circle */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={isDarkMode ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.16)"}
            strokeWidth={1.2}
            strokeDasharray="4 4"
          />

          {/* Radius dashed span */}
          <line
            x1={cx}
            y1={cy}
            x2={pencilX}
            y2={pencilY}
            stroke="#3b82f6"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />

          {/* Compass V-legs (generous transparent hit area so dragging the compass body is effortless) */}
          <g style={{ pointerEvents: "all", cursor: "move" }}>
            <polygon
              points={`${apexX},${apexY} ${cx},${cy} ${pencilX},${pencilY}`}
              fill="transparent"
            />
            <line
              x1={apexX}
              y1={apexY}
              x2={cx}
              y2={cy}
              stroke={legColor}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <line
              x1={apexX}
              y1={apexY}
              x2={pencilX}
              y2={pencilY}
              stroke={legColor}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <circle
              cx={apexX}
              cy={apexY}
              r={handleRadius}
              fill={fg}
              stroke={legColor}
              strokeWidth={2}
            />
            <line
              x1={apexX}
              y1={apexY - handleRadius}
              x2={apexX}
              y2={apexY - handleRadius * 2.4}
              stroke={fg}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {/* Center needle pin */}
            <circle cx={cx} cy={cy} r={16} fill="transparent" />
            <circle
              cx={cx}
              cy={cy}
              r={5}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={1.5}
            />
          </g>

          {/* Blue Radius Collar Handle */}
          <g
            onPointerDown={handleRadiusPointerDown}
            style={{ pointerEvents: "all", cursor: "ew-resize" }}
          >
            <circle cx={collarX} cy={collarY} r={16} fill="transparent" />
            <circle
              cx={collarX}
              cy={collarY}
              r={handleRadius}
              fill="#3b82f6"
              stroke="#ffffff"
              strokeWidth={2}
            />
          </g>

          {/* Red Pencil Tip Handle */}
          <g
            onPointerDown={handleSweepPointerDown}
            style={{ pointerEvents: "all", cursor: "crosshair" }}
          >
            <circle cx={pencilX} cy={pencilY} r={18} fill="transparent" />
            <circle
              cx={pencilX}
              cy={pencilY}
              r={handleRadius + 1}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={2}
            />
          </g>

          {/* Proportional Radius Readout */}
          <text
            x={cx}
            y={cy + labelFontSize + 12}
            fontSize={labelFontSize}
            fontFamily="monospace"
            fontWeight={700}
            textAnchor="middle"
            fill={fg}
          >
            r = {radiusCm} cm
          </text>
        </svg>
      </HTMLContainer>
    );
  }
}

export class CompassTool extends BaseBoxShapeTool {
  static override id = "compass";
  static override initial = "idle";
  override shapeType = "compass" as const;
}
export const compassSvgIconDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="0.72em" height="1em" viewBox="0 0 23 32">
	<path d="M0 0h23v32H0z" fill="none" />
	<path fill="currentColor" d="M11.514 6a.5.5 0 0 0 .5-.5V4h.486a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h.514v1.5a.5.5 0 0 0 .5.5M11 1h1v2h-1zM.268 31.817a.495.495 0 0 0 .674-.21l4.292-8.173a13.95 13.95 0 0 0 6.279 1.49c2.214 0 4.344-.521 6.265-1.483l4.278 8.166a.5.5 0 0 0 .675.211a.5.5 0 0 0 .211-.676l-4.288-8.185a14 14 0 0 0 2.758-2.128a2.5 2.5 0 0 0 0-3.535c-.945-.945-2.594-.943-3.535 0c-.473.473-.994.88-1.545 1.23l-2.358-4.501c.913-.729 1.511-1.837 1.511-3.093c0-2.19-1.782-3.973-3.973-3.973s-3.97 1.783-3.97 3.974c0 1.255.596 2.362 1.507 3.091L6.686 18.52a9 9 0 0 1-1.536-1.225c-.945-.945-2.594-.943-3.535 0a2.5 2.5 0 0 0 0 3.535a14 14 0 0 0 2.745 2.12L.058 31.142a.5.5 0 0 0 .21.675m3.114-14.255c.401 0 .778.156 1.062.439c1.886 1.886 4.396 2.924 7.07 2.924s5.186-1.038 7.072-2.924c.566-.567 1.555-.565 2.121 0a1.5 1.5 0 0 1 0 2.121a12.92 12.92 0 0 1-9.193 3.802a12.9 12.9 0 0 1-9.191-3.802a1.501 1.501 0 0 1 1.059-2.56m5.16-6.631c0-1.639 1.333-2.973 2.972-2.973s2.973 1.334 2.973 2.973s-1.334 2.973-2.973 2.973s-2.972-1.335-2.972-2.973m1.357 3.622a3.9 3.9 0 0 0 1.615.351c.574 0 1.117-.128 1.61-.348l2.335 4.457a8.98 8.98 0 0 1-7.899-.004z" />
</svg>
`,
)}`;

export function registerCompassTool(
  editor: Editor,
  tools: Record<string, TLUiToolItem<string, string>>,
) {
  tools.compass = {
    id: "compass",
    icon: "compass",
    label: "Compass",
    kbd: "c",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "compass");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 440 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "compass",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
