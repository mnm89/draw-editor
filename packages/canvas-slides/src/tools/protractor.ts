import { BaseBoxShapeTool, createShapeId, Editor } from "@draw-editor/core";

export class ProtractorTool extends BaseBoxShapeTool {
  static override id = "protractor";
  static override initial = "idle";
  override shapeType = "protractor" as const;
}

export function register(editor: Editor) {
  return {
    id: "protractor",
    icon: "protractor", // Or custom Lucide SVG via assetUrls.icons
    label: "Protractor",
    kbd: "p",
    onSelect: () => {
      const currentShapes = editor.getCurrentPageShapes();
      const existing = currentShapes.find((s) => s.type === "protractor");
      if (existing) {
        editor.deleteShapes([existing.id]);
        editor.setCurrentTool("select");
        return;
      }
      const { w, h } = { w: 440, h: 220 };
      const id = createShapeId();

      editor.createShape({
        id,
        type: "protractor",
        x: (1920 - w) / 2,
        y: (1080 - h) / 2,
      });

      editor.select(id);
      editor.setCurrentTool("select");
    },
  };
}
