import {
  TldrawUiButton,
  TldrawUiButtonIcon,
  TldrawUiButtonLabel,
  useEditor,
  useValue,
} from "@draw-editor/core";

export function PageMenu() {
  const editor = useEditor();
  const pages = useValue("pages", () => editor.getPages(), [editor]);
  const currentPageId = useValue(
    "currentPageId",
    () => editor.getCurrentPageId(),
    [editor],
  );
  const currentIndex = pages.findIndex((p) => p.id === currentPageId);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      <TldrawUiButton
        type="icon"
        title="Previous slide"
        disabled={currentIndex <= 0}
        onClick={() => editor.setCurrentPage(pages[currentIndex - 1].id)}
      >
        <TldrawUiButtonIcon icon="chevron-left" />
      </TldrawUiButton>

      <TldrawUiButton type="normal" title="Current slide">
        <TldrawUiButtonLabel>
          Slide {currentIndex + 1} / {pages.length}
        </TldrawUiButtonLabel>
      </TldrawUiButton>

      <TldrawUiButton
        type="icon"
        title="Next slide"
        disabled={currentIndex >= pages.length - 1}
        onClick={() => editor.setCurrentPage(pages[currentIndex + 1].id)}
      >
        <TldrawUiButtonIcon icon="chevron-right" />
      </TldrawUiButton>
    </div>
  );
}
