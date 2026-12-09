import type { TLAnyShapeUtilConstructor } from "@draw-editor/core";
import { FormulaShapeUtil } from "./formula";
import { FunctionPlotShapeUtil } from "./function-plot";

export const shapeUtils: TLAnyShapeUtilConstructor[] = [
  FormulaShapeUtil,
  FunctionPlotShapeUtil,
];
