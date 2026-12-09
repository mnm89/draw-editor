import {
  BaseBoxShapeTool,
  BaseBoxShapeUtil,
  createShapeId,
  Editor,
  HTMLContainer,
  Polygon2d,
  RecordProps,
  T,
  TLShape,
  TLUiToolItem,
  ToolbarItem,
  useValue,
  Vec,
} from "@draw-editor/core";
import { InstrumentCloseButton } from "../instrument-close";

declare module "@draw-editor/core" {
  export interface TLGlobalShapePropsMap {
    "set-square": {
      w: number;
      h: number;
      variant: "45-45-90" | "30-60-90";
    };
  }
}

export type SetSquareShape = TLShape<"set-square">;

const PX_PER_CM = 100;
const PX_PER_MM = 10;

export class SetSquareShapeUtil extends BaseBoxShapeUtil<SetSquareShape> {
  static override type = "set-square" as const;

  static override props: RecordProps<SetSquareShape> = {
    w: T.number,
    h: T.number,
    variant: T.literalEnum("45-45-90", "30-60-90"),
  };
  override getGeometry(shape: SetSquareShape) {
    const { w, h } = shape.props;
    return new Polygon2d({
      points: [new Vec(0, 0), new Vec(0, h), new Vec(w, h)],
      isFilled: true,
    });
  }

  override getDefaultProps(): SetSquareShape["props"] {
    return {
      w: 400, // 4 cm base
      h: 400, // 4 cm height (45-45-90)
      variant: "45-45-90",
    };
  }

  // Keep exact 45-45-90 (1:1) or 30-60-90 (√3:1) proportions when resizing
  override isAspectRatioLocked() {
    return true;
  }

  // Triangular selection outline matching the hypotenuse
  override getIndicatorPath(shape: SetSquareShape): Path2D {
    const { w, h } = shape.props;
    const path = new Path2D();
    path.moveTo(0, 0);
    path.lineTo(0, h);
    path.lineTo(w, h);
    path.closePath();
    return path;
  }

  override onDoubleClick(shape: SetSquareShape) {
    const nextVariant =
      shape.props.variant === "45-45-90" ? "30-60-90" : "45-45-90";
    const nextH =
      nextVariant === "45-45-90"
        ? shape.props.w
        : Math.round(shape.props.w * Math.sqrt(3));

    this.editor.updateShape<SetSquareShape>({
      id: shape.id,
      type: "set-square",
      props: { variant: nextVariant, h: nextH },
    });
  }

  override component(shape: SetSquareShape) {
    const isDarkMode = useValue(
      "isDarkMode",
      () => this.editor.user.getIsDarkMode(),
      [this.editor],
    );
    const { w, h, variant } = shape.props;
    const minSide = Math.min(w, h);

    // Scale font sizes and tick heights proportionally to the triangle size
    const labelFontSize = Math.max(10, Math.min(20, minSide * 0.032));
    const angleFontSize = Math.max(11, Math.min(22, minSide * 0.036));
    const cmTick = Math.max(14, minSide * 0.045);
    const halfCmTick = cmTick * 0.65;
    const mmTick = cmTick * 0.38;

    const fg = isDarkMode ? "#f4f4f5" : "#18181b";
    const muted = isDarkMode ? "#a1a1aa" : "#065f46";
    const angleDeg = ((((shape.rotation * 180) / Math.PI) % 360) + 360) % 360;

    const topAngle = variant === "45-45-90" ? "45°" : "30°";
    const rightAngle = variant === "45-45-90" ? "45°" : "60°";

    // Bottom horizontal leg ticks (0 -> w)
    const totalHorizontalMm = Math.floor(w / PX_PER_MM);
    const horizontalTicks = [];
    for (let mm = 0; mm <= totalHorizontalMm; mm++) {
      const x = mm * PX_PER_MM;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const len = isCm ? cmTick : isHalf ? halfCmTick : mmTick;

      horizontalTicks.push(
        <g key={`h-${mm}`}>
          <line
            x1={x}
            y1={h}
            x2={x}
            y2={h - len}
            stroke={fg}
            strokeWidth={isCm ? 1.5 : 0.9}
          />
          {isCm && mm > 0 && x < w - cmTick * 1.8 && (
            <text
              x={x}
              y={h - cmTick - 4}
              fontSize={labelFontSize}
              fontWeight={600}
              textAnchor="middle"
              fill={fg}
            >
              {mm / 10}
            </text>
          )}
        </g>,
      );
    }

    // Left vertical leg ticks (bottom h -> top 0)
    const totalVerticalMm = Math.floor(h / PX_PER_MM);
    const verticalTicks = [];
    for (let mm = 0; mm <= totalVerticalMm; mm++) {
      const y = h - mm * PX_PER_MM;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const len = isCm ? cmTick : isHalf ? halfCmTick : mmTick;

      verticalTicks.push(
        <g key={`v-${mm}`}>
          <line
            x1={0}
            y1={y}
            x2={len}
            y2={y}
            stroke={fg}
            strokeWidth={isCm ? 1.5 : 0.9}
          />
          {isCm && mm > 0 && y > cmTick * 1.8 && (
            <text
              x={cmTick + 5}
              y={y}
              fontSize={labelFontSize}
              fontWeight={600}
              dominantBaseline="middle"
              fill={fg}
            >
              {mm / 10}
            </text>
          )}
        </g>,
      );
    }

    // Inner triangular cutout (using evenodd fill rule so center stays transparent)
    const inset = Math.max(44, minSide * 0.16);
    const innerTopY = inset * 2.1;
    const innerRightX = w - inset * 2.1;
    const innerBottomY = h - inset;
    const hasCutout = innerRightX > inset + 20 && innerBottomY > innerTopY + 20;

    const outerTriangle = `M 0 0 L 0 ${h} L ${w} ${h} Z`;
    const innerCutout = hasCutout
      ? `M ${inset} ${innerTopY} L ${inset} ${innerBottomY} L ${innerRightX} ${innerBottomY} Z`
      : "";

    return (
      <HTMLContainer style={{ width: w, height: h, pointerEvents: "none" }}>
        <svg width={w} height={h} style={{ overflow: "visible" }}>
          <InstrumentCloseButton
            x={w - 22}
            y={h - 22}
            onClose={() => this.editor.deleteShapes([shape.id])}
          />
          {/* Translucent drafting triangle with hollow center */}
          <path
            d={`${outerTriangle} ${innerCutout}`}
            fillRule="evenodd"
            fill={
              isDarkMode
                ? "rgba(39, 39, 42, 0.80)"
                : "rgba(209, 250, 229, 0.80)"
            }
            stroke={
              isDarkMode ? "rgba(255,255,255,0.35)" : "rgba(5, 150, 105, 0.55)"
            }
            strokeWidth={1.5}
          />

          {/* Right-angle 90° square symbol at bottom-left corner */}
          <polyline
            points={`0,${h - cmTick * 0.9} ${cmTick * 0.9},${h - cmTick * 0.9} ${cmTick * 0.9},${h}`}
            fill="none"
            stroke="#ef4444"
            strokeWidth={1.4}
          />

          {horizontalTicks}
          {verticalTicks}

          {/* Corner angle labels */}
          <text
            x={10}
            y={cmTick * 1.6}
            fontSize={angleFontSize}
            fontWeight={700}
            fill={muted}
          >
            {topAngle}
          </text>
          <text
            x={w - cmTick * 2.1}
            y={h - 10}
            fontSize={angleFontSize}
            fontWeight={700}
            fill={muted}
          >
            {rightAngle}
          </text>

          {/* Center variant & tilt readout */}
          <text
            x={w * 0.34}
            y={h * 0.68}
            fontSize={labelFontSize}
            fontFamily="monospace"
            fontWeight={600}
            fill={muted}
          >
            {variant} · {angleDeg.toFixed(1)}°
          </text>
        </svg>
      </HTMLContainer>
    );
  }
}
export function SetSquareToobarItem() {
  return <ToolbarItem tool="set-square" />;
}
export class SetSquareTool extends BaseBoxShapeTool {
  static override id = "set-square";
  static override initial = "idle";
  override shapeType = "set-square" as const;
}

export const setSquareSvgIconDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 20 20">
	<path d="M0 0h20v20H0z" fill="none" />
	<path fill="currentColor" d="M2.309 2.038a.5.5 0 0 1 .545.108l15 15A.5.5 0 0 1 17.5 18h-15a.5.5 0 0 1-.5-.5v-15a.5.5 0 0 1 .309-.462M3 17h13.293L3 3.707z" />
	<path fill="currentColor" d="M5.226 8.705a.5.5 0 0 1 .545.108l5.416 5.416a.5.5 0 0 1-.354.854H5.417a.5.5 0 0 1-.5-.5V9.167a.5.5 0 0 1 .309-.462m.691 5.378h3.709l-3.709-3.709z" />
</svg>

`,
)}`;

export function registerSetSquareTool(
  editor: Editor,
  tools: Record<string, TLUiToolItem<string, string>>,
) {
  tools["set-square"] = {
    id: "set-square",
    icon: "set-square",
    label: "Set Square",
    kbd: "t",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "set-square");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 440 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "set-square",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
