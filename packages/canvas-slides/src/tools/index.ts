import {
  Editor,
  TLStateNodeConstructor,
  TLUiToolItem,
} from "@draw-editor/core";
import { FormulaTool, register as registerFormula } from "./formula";
import {
  FunctionPlotTool,
  register as registerFunctionPlot,
} from "./function-plot";

export const tools: TLStateNodeConstructor[] = [FormulaTool, FunctionPlotTool];

export const overrides = [registerFormula, registerFunctionPlot];
