'use client'
import { useCallback } from "react";
import {
  type TLComponents,
  Tldraw,
  type Editor,
  type HistoryEntry,
  type TLAssetStore,
  type TLEditorSnapshot,
  type TLRecord,
  type TLStoreSnapshot,
} from "@draw-editor/core";
import "@draw-editor/core/styles.css";

export const DRAWING_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

/** Stays under the 4.5 MB Vercel request cap once multipart overhead is added. */
export const MAX_DRAWING_ASSET_BYTES = 4 * 1024 * 1024;

export const MAX_DRAWING_IMAGE_DIMENSION = 2400;

/** Serialized tldraw document; images live in drawing-assets, not here. */
export const MAX_DRAWING_DOCUMENT_BYTES = 2 * 1024 * 1024;

const NO_VIDEOS: readonly string[] = [];

const COMPONENTS: TLComponents = {
  DebugMenu: null,
  DebugPanel: null,
  MainMenu: null,
  Minimap: null,
  HelperButtons: null,
  PageMenu: null,
};

type DrawEditorProps = {
  className?: string;
  /** Stable key per room/session (or admin doc). Omit in live rooms to avoid IDB leaks. */
  persistenceKey?: string;
  readOnly?: boolean;
  /** Optional initial snapshot (from store / saved drawing). */
  snapshot?: TLEditorSnapshot | TLStoreSnapshot | null;
  /** Without it, tldraw inlines pasted images as base64 inside the snapshot. */
  assets?: TLAssetStore;
  onMount?: (editor: Editor) => void;
  onChange?: (entry: HistoryEntry<TLRecord>) => void;
};

export function DrawEditor({
  className,
  persistenceKey,
  readOnly = false,
  snapshot,
  assets,
  onMount,
  onChange,
}: DrawEditorProps) {
  const handleMount = useCallback(
    (editor: Editor) => {
      if (readOnly) {
        editor.updateInstanceState({ isReadonly: true });
      }
      if (snapshot) {
        editor.loadSnapshot(snapshot);
      }
      onMount?.(editor);
      if (onChange) {
        editor.store.listen((entry) => onChange(entry), {
          source: "user",
          scope: "document",
        });
      }
    },
    [onChange, onMount, readOnly, snapshot],
  );

  return (
    <div
      className="relative h-full w-full min-h-0 overflow-hidden"
    >
      <Tldraw
        persistenceKey={persistenceKey}
        assets={assets}
        maxImageDimension={MAX_DRAWING_IMAGE_DIMENSION}
        maxAssetSize={MAX_DRAWING_ASSET_BYTES}
        acceptedImageMimeTypes={DRAWING_IMAGE_MIME_TYPES}
        acceptedVideoMimeTypes={NO_VIDEOS}
        onMount={handleMount}
        components={COMPONENTS}
      />
    </div>
  );
}
