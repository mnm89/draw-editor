import {
  BaseBoxShapeUtil,
  Circle2d,
  createShapeId,
  DefaultColorStyle,
  DefaultDashStyle,
  HTMLContainer,
  RecordProps,
  T,
  TLDefaultColorStyle,
  TLDefaultDashStyle,
  TLShape,
  useValue,
} from "@draw-editor/core";
import { getShapeStrokeColor } from "../utilities/colors";
import { InstrumentCloseButton } from "../components/instrument-close";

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
