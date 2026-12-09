import {
  BaseBoxShapeTool,
  BaseBoxShapeUtil,
  createShapeId,
  Editor,
  HTMLContainer,
  RecordProps,
  T,
  TLShape,
  TLUiToolItem,
  ToolbarItem,
  useValue,
} from "@draw-editor/core";
import { InstrumentCloseButton } from "../instrument-close";

declare module "@draw-editor/core" {
  export interface TLGlobalShapePropsMap {
    protractor: {
      w: number;
      h: number;

      armAngle: number; // 0° to 180° measured from the right baseline
    };
  }
}

export type ProtractorShape = TLShape<"protractor">;

export class ProtractorShapeUtil extends BaseBoxShapeUtil<ProtractorShape> {
  static override type = "protractor" as const;

  static override props: RecordProps<ProtractorShape> = {
    w: T.number,
    h: T.number,
    armAngle: T.number,
  };

  override canResize() {
    return true;
  }

  override isAspectRatioLocked() {
    return true;
  }

  override getDefaultProps(): ProtractorShape["props"] {
    return {
      w: 440,
      h: 220,
      armAngle: 45,
    };
  }

  override getIndicatorPath(shape: ProtractorShape): Path2D {
    const { w, h } = shape.props;
    const r = w / 2;
    const path = new Path2D();
    path.arc(r, h, r, Math.PI, 0, false);
    path.closePath();
    return path;
  }

  override component(shape: ProtractorShape) {
    const isDarkMode = useValue(
      "isDarkMode",
      () => this.editor.user.getIsDarkMode(),
      [this.editor],
    );
    const { w, h, armAngle } = shape.props;
    const r = w / 2;
    const cx = r;
    const cy = h;

    // Scale typography & tick offsets proportionally to the protractor radius `r`
    const degreeFontSize = Math.max(9, Math.min(20, r * 0.055));
    const badgeFontSize = Math.max(11, Math.min(24, r * 0.068));
    const tickTenInner = r - Math.max(12, r * 0.085);
    const tickFiveInner = r - Math.max(8, r * 0.055);
    const tickOneInner = r - Math.max(5, r * 0.032);
    const labelRadius = r - Math.max(24, r * 0.155);

    const fg = isDarkMode ? "#f4f4f5" : "#18181b";
    const muted = isDarkMode ? "#a1a1aa" : "#52525b";
    const accent = "#ef4444";

    // Convert armAngle (0° on right baseline -> 180° on left baseline) to SVG coordinates
    const armRad = (armAngle * Math.PI) / 180;
    const armLen = r - 6;
    const armX = cx + armLen * Math.cos(armRad);
    const armY = cy - armLen * Math.sin(armRad);

    // Shaded wedge between 0° baseline (right) and armAngle
    const wedgeR = r * 0.42;
    const wedgeEndX = cx + wedgeR * Math.cos(armRad);
    const wedgeEndY = cy - wedgeR * Math.sin(armRad);
    const wedgePath =
      armAngle > 0
        ? `M ${cx} ${cy} L ${cx + wedgeR} ${cy} A ${wedgeR} ${wedgeR} 0 0 0 ${wedgeEndX} ${wedgeEndY} Z`
        : "";

    const handleArmPointerDown = (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      const svgEl = e.currentTarget.ownerSVGElement;
      if (!svgEl) return;

      e.currentTarget.setPointerCapture(e.pointerId);

      const updateAngleFromEvent = (
        clientX: number,
        clientY: number,
        snap: boolean,
      ) => {
        const rect = svgEl.getBoundingClientRect();
        // Vertex position in screen coordinates (accounts for zoom, pan, and protractor rotation)
        const scaleX = rect.width / w;
        const scaleY = rect.height / h;

        // Convert pointer screen coords to page space, then into shape's local rotated space
        const pagePt = this.editor.screenToPage({ x: clientX, y: clientY });
        const localPt = this.editor.getPointInShapeSpace(shape, pagePt);

        const dx = localPt.x - cx;
        const dy = cy - localPt.y; // Positive upward

        let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        // Clamp to upper semicircle [0°, 180°]
        if (deg < -90) deg = 180;
        else if (deg < 0) deg = 0;

        if (snap) {
          deg = Math.round(deg / 5) * 5;
        } else {
          deg = Math.round(deg * 10) / 10;
        }

        this.editor.updateShape<ProtractorShape>({
          id: shape.id,
          type: "protractor",
          props: { armAngle: deg },
        });
      };

      const onPointerMove = (moveEvent: PointerEvent) => {
        updateAngleFromEvent(
          moveEvent.clientX,
          moveEvent.clientY,
          moveEvent.shiftKey,
        );
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    };

    const degreeMarks = [];
    for (let deg = 0; deg <= 180; deg++) {
      const rad = (deg * Math.PI) / 180;
      const isTen = deg % 10 === 0;
      const isFive = deg % 5 === 0 && !isTen;

      const outerR = r - 2;
      const innerR = isTen
        ? tickTenInner
        : isFive
          ? tickFiveInner
          : tickOneInner;

      const x1 = cx + outerR * Math.cos(Math.PI + rad);
      const y1 = cy + outerR * Math.sin(Math.PI + rad);
      const x2 = cx + innerR * Math.cos(Math.PI + rad);
      const y2 = cy + innerR * Math.sin(Math.PI + rad);

      degreeMarks.push(
        <g key={deg}>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={fg}
            strokeWidth={isTen ? 1.5 : 0.8}
          />
          {isTen && deg > 0 && deg < 180 && (
            <text
              x={cx + labelRadius * Math.cos(Math.PI + rad)}
              y={cy + labelRadius * Math.sin(Math.PI + rad)}
              fontSize={degreeFontSize}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={muted}
            >
              {180 - deg}°
            </text>
          )}
        </g>,
      );
    }

    return (
      <HTMLContainer style={{ width: w, height: h, pointerEvents: "none" }}>
        <svg width={w} height={h} style={{ overflow: "visible" }}>
          <InstrumentCloseButton
            x={cx}
            y={18}
            onClose={() => this.editor.deleteShapes([shape.id])}
          />
          {/* Translucent semicircular body */}
          <path
            d={`M 0 ${h} A ${r} ${r} 0 0 1 ${w} ${h} Z`}
            fill={
              isDarkMode
                ? "rgba(39, 39, 42, 0.78)"
                : "rgba(224, 242, 254, 0.78)"
            }
            stroke={
              isDarkMode ? "rgba(255,255,255,0.35)" : "rgba(2, 132, 199, 0.55)"
            }
            strokeWidth={1.5}
          />

          {/* Shaded measured angle sector */}
          {wedgePath && <path d={wedgePath} fill="rgba(239, 68, 68, 0.18)" />}

          {/* Degree ticks & labels */}
          {degreeMarks}

          {/* Reference 0° baseline ray */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + r - 4}
            y2={cy}
            stroke={accent}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />

          {/* Draggable angle arm + handle */}
          <g
            onPointerDown={handleArmPointerDown}
            style={{ pointerEvents: "all", cursor: "grab" }}
          >
            {/* Invisible wide hit-target line so grabbing the arm is effortless */}
            <line
              x1={cx}
              y1={cy}
              x2={armX}
              y2={armY}
              stroke="transparent"
              strokeWidth={16}
            />
            {/* Visible radial indicator needle */}
            <line
              x1={cx}
              y1={cy}
              x2={armX}
              y2={armY}
              stroke={accent}
              strokeWidth={2.25}
            />
            {/* Circular drag knob near the outer arc */}
            <circle
              cx={cx + (r - 22) * Math.cos(armRad)}
              cy={cy - (r - 22) * Math.sin(armRad)}
              r={8}
              fill={accent}
              stroke="#ffffff"
              strokeWidth={2}
            />
          </g>

          {/* Origin vertex crosshair */}
          <circle cx={cx} cy={cy} r={4} fill={accent} />

          {/* Live angle readout badge */}
          <text
            x={cx}
            y={cy - r * 0.52}
            fontSize={badgeFontSize}
            fontFamily="monospace"
            fontWeight={700}
            textAnchor="middle"
            fill={fg}
          >
            ∠ {armAngle.toFixed(1)}° (sup: {(180 - armAngle).toFixed(1)}°)
          </text>
        </svg>
      </HTMLContainer>
    );
  }
}

export function ProtractorToobarItem() {
  return <ToolbarItem tool="protractor" />;
}

export class ProtractorTool extends BaseBoxShapeTool {
  static override id = "protractor";
  static override initial = "idle";
  override shapeType = "protractor" as const;
}

export const protractorSvgIconDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 20 20">
	<path d="M0 0h20v20H0z" fill="none" />
	<path fill="currentColor" d="M10 6.167A8.833 8.833 0 0 1 18.833 15a.5.5 0 0 1-.5.5H1.667a.5.5 0 0 1-.5-.5A8.833 8.833 0 0 1 10 6.167m0 1A7.83 7.83 0 0 0 2.185 14.5h15.63A7.83 7.83 0 0 0 10 7.167" />
	<path fill="currentColor" d="M4.477 11.234a.5.5 0 0 1-.5.866l-1.444-.834l.5-.866zM7.1 8.978a.5.5 0 1 1-.866.5L5.4 8.033l.866-.5zm2.4-.645V6.667h1v1.666a.5.5 0 0 1-1 0m5.1-.3l-.834 1.445a.5.5 0 0 1-.866-.5l.834-1.445zm2.867 3.233l-1.444.834a.5.5 0 1 1-.5-.866l1.444-.834zM10 12.833c1.196 0 2.167.97 2.167 2.167h-1a1.168 1.168 0 0 0-2.334 0h-1c0-1.196.97-2.167 2.167-2.167" />
</svg>

`,
)}`;
export function registerProtractorTool(
  editor: Editor,
  tools: Record<string, TLUiToolItem<string, string>>,
) {
  tools.protractor = {
    id: "protractor",
    icon: "protractor", // Or custom Lucide SVG via assetUrls.icons
    label: "Protractor",
    kbd: "p",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "protractor");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 220 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "protractor",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
