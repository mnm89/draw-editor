import { useCallback } from "react";
import { SlideDeckEditorProps } from "./editor";
import { Editor, StoreBeforeChangeHandler, TLShape } from "@draw-editor/core";
import { setupSlideConstraints } from "./slide-constraints";

export function useHandleMount({
  readOnly,
  onChange,
  onPageChange,
  onMount,
  snapshot,
}: SlideDeckEditorProps) {
  const handleMount = useCallback(
    (editor: Editor) => {
      setupSlideConstraints(editor);

      if (snapshot) {
        editor.loadSnapshot(snapshot);
      }
      if (readOnly) {
        editor.updateInstanceState({ isReadonly: true });
        editor.setCameraOptions({ isLocked: true });
      }
      if (onMount) {
        onMount(editor);
      }

      if (onChange) {
        editor.store.listen((entry) => onChange(entry), {
          source: "user",
          scope: "document",
        });
      }
      if (onPageChange) {
        let lastPageId = editor.getCurrentPageId();
        editor.store.listen(
          () => {
            const currentPageId = editor.getCurrentPageId();
            if (currentPageId !== lastPageId) {
              lastPageId = currentPageId;
              onPageChange(currentPageId);
            }
          },
          { scope: "session", source: "user" },
        );
      }
    },
    [onChange, onMount, readOnly, snapshot],
  );

  return handleMount;
}
