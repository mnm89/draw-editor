"use client";
import type {
  Editor,
  HistoryEntry,
  RecursivePartial,
  TLAnyShapeUtilConstructor,
  TLComponents,
  TLEditorSnapshot,
  TLPageId,
  TLRecord,
  TLStateNodeConstructor,
  TLStoreSnapshot,
  TLUiAssetUrls,
  TLUiOverrides,
} from "@draw-editor/core";
import { SlideSurface } from "./slide-surface";
import { assets } from "./assets";
import {
  ACCEPTED_IMAGE_MIME_TYPES,
  ACCEPTED_VIDEOS_MIME_TYPES,
  MAX_ASSET_SIZE,
  MAX_IMAGE_DIMENSION,
} from "./constants";
import { useHandleMount } from "./handle-mount";
import dynamic from "next/dynamic";
import { PageCameraController } from "./page-controller";

import "@draw-editor/core/styles.css";
import { SlideOuterClipMask } from "./slide-outer-clip";
import { PageMenu } from "./page-menu";
import { MainMenu } from "./main-menu";
import { exportCurrentSlidePng } from "./export-actions";
import { Toolbar } from "./tool-bar";
import {
  FormulaShapeUtil,
  formulaSvgIconDataUrl,
  FormulaTool,
  registerFormulaTool,
} from "./tools/formula";
import {
  ProtractorShapeUtil,
  protractorSvgIconDataUrl,
  ProtractorTool,
  registerProtractorTool,
} from "./tools/protractor";
import {
  registerRulerTool,
  RulerShapeUtil,
  rulerSvgIconDataUrl,
  RulerTool,
} from "./tools/ruler";
import {
  registerSetSquareTool,
  SetSquareShapeUtil,
  setSquareSvgIconDataUrl,
  SetSquareTool,
} from "./tools/set-square";
import { geoToolsSvgIconDataUrl } from "./geometry-toolbar-item";
import {
  CompassArcShapeUtil,
  CompassShapeUtil,
  compassSvgIconDataUrl,
  CompassTool,
  registerCompassTool,
} from "./tools/compass";
import {
  FunctionPlotShapeUtil,
  functionPlotSvgIconDataUrl,
  FunctionPlotTool,
  registerFunctionPlotTool,
} from "./tools/function-plot";

const Tldraw = dynamic(
  () => import("@draw-editor/core").then((m) => m.Tldraw),
  { ssr: false },
);

const components: TLComponents = {
  OnTheCanvas: SlideSurface,
  InFrontOfTheCanvas: SlideOuterClipMask,
  Minimap: null,
  PageMenu: PageMenu,
  StylePanel: null,
  ActionsMenu: null,
  MainMenu: MainMenu,
  Toolbar: Toolbar,
  // Replace the built-in Pages menu with your own custom slide switcher if desired:
  // PageMenu: CustomSlideMenu,
};
const overrides: TLUiOverrides = {
  tools(editor, tools) {
    registerFormulaTool(editor, tools);
    registerRulerTool(editor, tools);
    registerProtractorTool(editor, tools);
    registerSetSquareTool(editor, tools);
    registerCompassTool(editor, tools);
    registerFunctionPlotTool(editor, tools);
    return tools;
  },
  actions(editor, actions) {
    const {
      "export-as-svg": _removeExportSvg,
      "export-all-as-svg": _removeExportAllSvg,
      "export-all-as-png": _removedExportAllAsPng,
      "export-as-png": exportPng,
      ...remaining
    } = actions;

    return {
      ...remaining,
      "export-as-png": {
        ...exportPng,
        onSelect() {
          exportCurrentSlidePng(editor);
        },
      },
    };
  },
};

const assetsUrls: RecursivePartial<TLUiAssetUrls> = {
  icons: {
    formula: formulaSvgIconDataUrl,
    ruler: rulerSvgIconDataUrl,
    protractor: protractorSvgIconDataUrl,
    "set-square": setSquareSvgIconDataUrl,
    "geo-tools": geoToolsSvgIconDataUrl,
    compass: compassSvgIconDataUrl,
    "function-plot": functionPlotSvgIconDataUrl,
  },
};

export const shapeUtils: TLAnyShapeUtilConstructor[] = [
  FormulaShapeUtil,
  RulerShapeUtil,
  ProtractorShapeUtil,
  SetSquareShapeUtil,
  CompassShapeUtil,
  CompassArcShapeUtil,
  FunctionPlotShapeUtil,
];
export const tools: TLStateNodeConstructor[] = [
  FormulaTool,
  RulerTool,
  ProtractorTool,
  SetSquareTool,
  CompassTool,
  FunctionPlotTool,
];

export type SlideDeckEditorProps = {
  readOnly?: boolean;
  /** Optional initial snapshot (from store / saved drawing). */
  snapshot?: TLEditorSnapshot | TLStoreSnapshot | null;
  onMount?: (editor: Editor) => void;
  onChange?: (entry: HistoryEntry<TLRecord>) => void;
  onPageChange?: (page: TLPageId) => void;
};

export function SlideDeckEditor(props: SlideDeckEditorProps) {
  const onMount = useHandleMount(props);
  return (
    <Tldraw
      className="h-full w-full"
      tools={tools}
      shapeUtils={shapeUtils}
      components={components}
      overrides={overrides}
      assets={assets}
      maxImageDimension={MAX_IMAGE_DIMENSION}
      maxAssetSize={MAX_ASSET_SIZE}
      acceptedImageMimeTypes={ACCEPTED_IMAGE_MIME_TYPES}
      acceptedVideoMimeTypes={ACCEPTED_VIDEOS_MIME_TYPES}
      onMount={onMount}
      locale="fr"
      assetUrls={assetsUrls}
    >
      <PageCameraController />
    </Tldraw>
  );
}
