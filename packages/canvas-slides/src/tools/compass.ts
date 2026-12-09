import { BaseBoxShapeTool, createShapeId, Editor } from "@draw-editor/core";

export class CompassTool extends BaseBoxShapeTool {
  static override id = "compass";
  static override initial = "idle";
  override shapeType = "compass" as const;
}

export function register(editor: Editor) {
  return {
    id: "compass",
    icon: "compass",
    label: "Compass",
    kbd: "c",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "compass");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 440 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "compass",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
