import {
  BaseBoxShapeUtil,
  DefaultColorStyle,
  RecordProps,
  T,
  TLBaseShape,
  TLDefaultColorStyle,
} from "@draw-editor/core";
import { FormulaShape } from "../components/shapes/formula";

declare module "@draw-editor/core" {
  export interface TLGlobalShapePropsMap {
    formula: {
      w: number;
      h: number;
      latex: string;
      color?: TLDefaultColorStyle;
    };
  }
}

export type FormulaShape = TLBaseShape<
  "formula",
  {
    w: number;
    h: number;
    latex: string;
    color?: TLDefaultColorStyle;
  }
>;

export class FormulaShapeUtil extends BaseBoxShapeUtil<FormulaShape> {
  static override type = "formula" as const;

  static override props: RecordProps<FormulaShape> = {
    w: T.number,
    h: T.number,
    latex: T.string,
    color: DefaultColorStyle,
  };

  override getIndicatorPath(shape: FormulaShape): Path2D {
    const path = new Path2D();
    path.rect(0, 0, shape.props.w, shape.props.h);
    return path;
  }
  override canEdit() {
    return true;
  }

  override getDefaultProps(): FormulaShape["props"] {
    return {
      w: 550,
      h: 200,
      latex: String.raw`E = mc^2 \quad \int_a^b f(x)\,dx`,
      color: "black",
    };
  }

  override component(shape: FormulaShape) {
    return <FormulaShape shape={shape} />;
  }
}
