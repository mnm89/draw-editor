import { useEffect } from "react";
import { useEditor, useValue } from "@draw-editor/core";

export function PresentationController() {
  const editor = useEditor();
  const pages = useValue("pages", () => editor.getPages(), [editor]);
  const currentPageId = useValue(
    "currentPageId",
    () => editor.getCurrentPageId(),
    [editor],
  );
  const isFocusMode = useValue(
    "isFocusMode",
    () => editor.getInstanceState().isFocusMode,
    [editor],
  );
  const currentIndex = pages.findIndex((p) => p.id === currentPageId);

  const exitPresentation = () => {
    editor.updateInstanceState({ isFocusMode: false });
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Enter/exit browser fullscreen & clear selection whenever Focus Mode changes
  useEffect(() => {
    if (isFocusMode) {
      editor.selectNone();
      editor.setEditingShape(null);
      // Use 'laser' for live pointer highlights or 'hand' to prevent accidental shape edits
      editor.setCurrentTool("laser");
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      editor.setCurrentTool("select");
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
  }, [editor, isFocusMode]);

  // Keyboard navigation & Esc exit while presenting
  useEffect(() => {
    if (!isFocusMode) return;

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        editor.updateInstanceState({ isFocusMode: false });
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        exitPresentation();
      } else if (
        e.key === "ArrowRight" ||
        e.key === " " ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        const next = pages[currentIndex + 1];
        if (next) editor.setCurrentPage(next.id);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        const prev = pages[currentIndex - 1];
        if (prev) editor.setCurrentPage(prev.id);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [editor, isFocusMode, pages, currentIndex]);

  if (!isFocusMode) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 16px",
        borderRadius: 999,
        backgroundColor: "rgba(24, 24, 27, 0.85)",
        color: "#ffffff",
        backdropFilter: "blur(8px)",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
        fontSize: 14,
        zIndex: 9999,
      }}
    >
      <button
        type="button"
        disabled={currentIndex <= 0}
        onClick={() => editor.setCurrentPage(pages[currentIndex - 1].id)}
        style={{
          background: "transparent",
          border: "none",
          color: "inherit",
          cursor: "pointer",
          fontSize: 16,
        }}
      >
        ←
      </button>

      <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
        {currentIndex + 1} / {pages.length} · {pages[currentIndex]?.name}
      </span>

      <button
        type="button"
        disabled={currentIndex >= pages.length - 1}
        onClick={() => editor.setCurrentPage(pages[currentIndex + 1].id)}
        style={{
          background: "transparent",
          border: "none",
          color: "inherit",
          cursor: "pointer",
          fontSize: 16,
        }}
      >
        →
      </button>

      <span style={{ opacity: 0.3 }}>|</span>
    </div>
  );
}
