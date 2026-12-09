import { BaseBoxShapeTool, createShapeId, Editor } from "@draw-editor/core";

export class SetSquareTool extends BaseBoxShapeTool {
  static override id = "set-square";
  static override initial = "idle";
  override shapeType = "set-square" as const;
}

export function register(editor: Editor) {
  return {
    id: "set-square",
    icon: "set-square",
    label: "Set Square",
    kbd: "t",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "set-square");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 440 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "set-square",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
