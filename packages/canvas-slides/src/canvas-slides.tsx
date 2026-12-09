import {
  Editor,
  HistoryEntry,
  TLAssetStore,
  Tldraw,
  TLEditorSnapshot,
  TLPageId,
  TLRecord,
  TLStoreSnapshot,
} from "@draw-editor/core";
import { PageCameraController } from "./components/controllers/page-camera";
import { overrides, tools } from "./tools";
import { shapeUtils } from "./shapes";
import { useOnMount } from "./hooks/on-mount";
import { setupSlideConstraints } from "./utilities/slide-constraints";
import {
  ACCEPTED_IMAGE_MIME_TYPES,
  ACCEPTED_VIDEOS_MIME_TYPES,
  MAX_ASSET_SIZE,
  MAX_IMAGE_DIMENSION,
} from "./constants";
import { assetsUrls } from "./assets";
import { SlideSurface } from "./components/slide/surface";
import { SlideOuterClipMask } from "./components/slide/outer-clip";
import { PageMenu } from "./components/menus/page";
import { MainMenu } from "./components/menus/main";
import { Toolbar } from "./components/toolbar";

export interface CanvasSildesProps {
  readOnly?: boolean;
  /** Optional initial snapshot (from store / saved drawing). */
  snapshot?: TLEditorSnapshot | TLStoreSnapshot | null;
  onMount?: (editor: Editor) => void;
  onChange?: (entry: HistoryEntry<TLRecord>) => void;
  onPageChange?: (page: TLPageId) => void;
  assetStore?: TLAssetStore;
}

function CanvasSildes(props: CanvasSildesProps) {
  const onMount = useOnMount(props);
  return (
    <Tldraw
      className="h-full w-full"
      tools={tools}
      shapeUtils={shapeUtils}
      components={{
        OnTheCanvas: SlideSurface,
        InFrontOfTheCanvas: SlideOuterClipMask,
        Minimap: null,
        PageMenu: PageMenu,
        StylePanel: null,
        ActionsMenu: null,
        MainMenu: MainMenu,
        Toolbar: Toolbar,
      }}
      overrides={{
        tools(editor, tools) {
          overrides.forEach((overrideFn) => {
            const override = overrideFn(editor);
            tools[override.id] = override;
          });
          return tools;
        },
      }}
      assets={props.assetStore}
      maxImageDimension={MAX_IMAGE_DIMENSION}
      maxAssetSize={MAX_ASSET_SIZE}
      acceptedImageMimeTypes={ACCEPTED_IMAGE_MIME_TYPES}
      acceptedVideoMimeTypes={ACCEPTED_VIDEOS_MIME_TYPES}
      onMount={(editor) => {
        setupSlideConstraints(editor);
        onMount(editor);
      }}
      assetUrls={assetsUrls}
    >
      <PageCameraController />
    </Tldraw>
  );
}
export default CanvasSildes;
