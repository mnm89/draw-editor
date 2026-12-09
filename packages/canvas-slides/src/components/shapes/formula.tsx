import { HTMLContainer, useEditor } from "@draw-editor/core";
import type { FormulaShape as FormulaShapeType } from "../../shapes/formula";
import katex from "katex";

export function FormulaShape({ shape }: { shape: FormulaShapeType }) {
  const editor = useEditor();
  const isEditing = editor.getEditingShapeId() === shape.id;
  const html = katex.renderToString(
    shape.props.latex || "\\text{Empty formula}",
    {
      throwOnError: false,
      displayMode: true,
    },
  );
  return (
    <HTMLContainer
      id={shape.id}
      style={{
        width: shape.props.w,
        height: shape.props.h,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        pointerEvents: isEditing ? "all" : "none",
        padding: 8,
      }}
    >
      {isEditing ? (
        <textarea
          autoFocus
          value={shape.props.latex}
          onPointerDown={(e) => e.stopPropagation()}
          onChange={(e) =>
            editor.updateShape({
              id: shape.id,
              type: "formula" as any,
              props: { latex: e.target.value },
            })
          }
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "Escape") {
              editor.setEditingShape(null);
            }
          }}
          style={{
            width: "100%",
            padding: "6px 10px",
            fontSize: 16,
            fontFamily: "monospace",
            borderRadius: 6,
            height: "100%",
            border: "1px solid var(--tl-color-selected)",
            background: "var(--tl-color-panel)",
            color: "var(--tl-color-text)",
          }}
        />
      ) : (
        <div
          style={{
            fontSize: Math.max(16, Math.min(shape.props.h * 0.45, 48)),
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </HTMLContainer>
  );
}
