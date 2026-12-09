"use client";
import { useEditor, useValue } from "@draw-editor/core";
import { useEffect } from "react";
import { PADDING, PAGE_BOUNDS } from "../../constants";

export function PageCameraController() {
  const editor = useEditor();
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

  useEffect(() => {
    const fitPageToScreen = () => {
      const viewport = editor.getViewportScreenBounds();

      // Wait until the container actually has width and height
      if (viewport.w <= 0 || viewport.h <= 0) return;

      const targetPadding = isFocusMode ? 0 : PADDING;
      // Prevent padding from exceeding the available viewport space
      const padX = Math.min(targetPadding, Math.floor(viewport.w * 0.2));
      const padY = Math.min(targetPadding, Math.floor(viewport.h * 0.2));

      editor.setCameraOptions({
        zoomSteps: [1, 1.5, 2, 3, 4],
        constraints: {
          bounds: PAGE_BOUNDS,
          padding: { x: padX, y: padY },
          origin: { x: 0.5, y: 0.5 },
          initialZoom: "fit-max",
          baseZoom: "fit-max",
          behavior: "fixed",
        },
      });

      editor.zoomToBounds(PAGE_BOUNDS, {
        inset: Math.min(padX, padY),
        force: true,
      });
    };

    fitPageToScreen();

    const container = editor.getContainer();
    const observer = new ResizeObserver(fitPageToScreen);
    observer.observe(container);

    return () => observer.disconnect();
  }, [editor, currentPageId, isFocusMode]);

  return null;
}
