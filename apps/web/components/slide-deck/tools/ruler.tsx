import { InstrumentCloseButton } from "@/components/slide-deck/instrument-close";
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

declare module "@draw-editor/core" {
  export interface TLGlobalShapePropsMap {
    ruler: {
      w: number;
      h: number;
    };
  }
}

export type RulerShape = TLShape<"ruler">;

// 100 canvas px = 1 cm (10 px per mm)
const PX_PER_CM = 100;
const PX_PER_MM = 10;

export class RulerShapeUtil extends BaseBoxShapeUtil<RulerShape> {
  static override type = "ruler" as const;

  static override props: RecordProps<RulerShape> = {
    w: T.number,
    h: T.number,
  };

  override getDefaultProps(): RulerShape["props"] {
    return {
      w: 600, // 6 cm default
      h: 84,
    };
  }

  override getIndicatorPath(shape: RulerShape): Path2D {
    const path = new Path2D();
    path.rect(0, 0, shape.props.w, shape.props.h);
    return path;
  }

  override component(shape: RulerShape) {
    const isDarkMode = useValue(
      "isDarkMode",
      () => this.editor.user.getIsDarkMode(),
      [this.editor],
    );
    const { w, h } = shape.props;

    const cmFontSize = Math.max(10, Math.min(22, h * 0.16));
    const readoutFontSize = Math.max(10, Math.min(20, h * 0.14));
    const cmTickH = h * 0.3;
    const halfCmTickH = h * 0.2;
    const mmTickH = h * 0.12;

    const totalMm = Math.floor(w / PX_PER_MM);
    const angleDeg = ((((shape.rotation * 180) / Math.PI) % 360) + 360) % 360;
    const lengthCm = (w / PX_PER_CM).toFixed(1);

    const ticks = [];
    for (let mm = 0; mm <= totalMm; mm++) {
      const x = mm * PX_PER_MM;
      const isCm = mm % 10 === 0;
      const isHalfCm = mm % 5 === 0 && !isCm;
      const tickHeight = isCm ? cmTickH : isHalfCm ? halfCmTickH : mmTickH;

      ticks.push(
        <g key={mm}>
          <line
            x1={x}
            y1={0}
            x2={x}
            y2={tickHeight}
            stroke={isDarkMode ? "#f4f4f5" : "#18181b"}
            strokeWidth={isCm ? 1.75 : 1}
          />
          {isCm && mm > 0 && x < w - 16 && (
            <text
              x={x}
              y={cmTickH + cmFontSize + 2}
              fontSize={cmFontSize}
              fontWeight={600}
              textAnchor="middle"
              fill={isDarkMode ? "#e4e4e7" : "#27272a"}
            >
              {mm / 10}
            </text>
          )}
        </g>,
      );
    }

    return (
      <HTMLContainer style={{ width: w, height: h, pointerEvents: "none" }}>
        <svg
          width={w}
          height={h}
          style={{
            borderRadius: 6,
            backgroundColor: isDarkMode
              ? "rgba(39, 39, 42, 0.85)"
              : "rgba(254, 249, 195, 0.88)",
            border: `1.5px solid ${isDarkMode ? "rgba(255,255,255,0.28)" : "rgba(161, 98, 7, 0.45)"}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          }}
        >
          <InstrumentCloseButton
            x={w - 16}
            y={16}
            onClose={() => this.editor.deleteShapes([shape.id])}
          />
          {ticks}
          <text
            x={12}
            y={h - Math.max(8, h * 0.12)}
            fontSize={readoutFontSize}
            fontFamily="monospace"
            fill={isDarkMode ? "#a1a1aa" : "#713f12"}
          >
            {lengthCm} cm · {angleDeg.toFixed(1)}°
          </text>
        </svg>
      </HTMLContainer>
    );
  }
}
export function RulerToobarItem() {
  return <ToolbarItem tool="ruler" />;
}
export class RulerTool extends BaseBoxShapeTool {
  static override id = "ruler";
  static override initial = "idle";
  override shapeType = "ruler" as const;
}

export const rulerSvgIconDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 20 20">
	<path d="M0 0h20v20H0z" fill="none" />
	<path fill="currentColor" d="M12.5 2A1.5 1.5 0 0 1 14 3.5v13a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 6 16.5v-13A1.5 1.5 0 0 1 7.5 2zm-5 1a.5.5 0 0 0-.5.5v1h2.5a.5.5 0 0 1 0 1H7V7h3.5a.5.5 0 0 1 0 1H7v1.5h2.5a.5.5 0 0 1 0 1H7v1.504h3.5a.5.5 0 0 1 0 1H7V14.5h2.5a.5.5 0 0 1 0 1H7v1a.5.5 0 0 0 .5.5h5a.5.5 0 0 0 .5-.5v-13a.5.5 0 0 0-.5-.5z" />
</svg>
`,
)}`;

export function registerRulerTool(
  editor: Editor,
  tools: Record<string, TLUiToolItem<string, string>>,
) {
  tools.ruler = {
    id: "ruler",
    icon: "ruler",
    label: "Ruler",
    kbd: "r",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "ruler");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 600, h: 84 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "ruler",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
