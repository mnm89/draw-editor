import type { TLAnyShapeUtilConstructor } from "@draw-editor/core";
import { FormulaShapeUtil } from "./formula";
import { FunctionPlotShapeUtil } from "./function-plot";
import { CompassArcShapeUtil } from "./compass";
import { ProtractorShapeUtil } from "./protractor";
import { RulerShapeUtil } from "./ruler";
import { SetSquareShapeUtil } from "./set-square";

export const shapeUtils: TLAnyShapeUtilConstructor[] = [
  FormulaShapeUtil,
  FunctionPlotShapeUtil,
  CompassArcShapeUtil,
  ProtractorShapeUtil,
  RulerShapeUtil,
  SetSquareShapeUtil,
];
