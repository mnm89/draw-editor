"use client";

import { lazy, Suspense, SuspenseProps } from "react";

import type { CanvasSildesProps } from "./canvas-slides";

export type EditorProps = CanvasSildesProps & {
  fallback?: SuspenseProps["fallback"];
};

const CanvasSlides = lazy(() => import("./canvas-slides"));

function EditorWrapper({ fallback, ...editorProps }: EditorProps) {
  return (
    <Suspense fallback={fallback ?? <div>Loading editor...</div>}>
      <CanvasSlides {...editorProps} />
    </Suspense>
  );
}

export default EditorWrapper;
