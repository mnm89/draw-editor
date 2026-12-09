import { BaseBoxShapeTool, createShapeId, Editor } from "@draw-editor/core";

export class RulerTool extends BaseBoxShapeTool {
  static override id = "ruler";
  static override initial = "idle";
  override shapeType = "ruler" as const;
}

export function register(editor: Editor) {
  return {
    id: "ruler",
    icon: "ruler",
    label: "Ruler",
    kbd: "r",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "ruler");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 600, h: 84 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "ruler",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
