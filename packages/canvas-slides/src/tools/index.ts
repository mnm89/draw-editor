import {
  Editor,
  TLStateNodeConstructor,
  TLUiToolItem,
} from "@draw-editor/core";
import { FormulaTool, register as registerFormula } from "./formula";

export const tools: TLStateNodeConstructor[] = [FormulaTool];

export const overrides = [registerFormula];
