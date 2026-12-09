import { useEditor, useValue } from "@draw-editor/core";
import { PAGE_BOUNDS } from "../../constants";

export function SlideSurface() {
  const editor = useEditor();
  const isDarkMode = useValue("isDarkMode", () => editor.user.getIsDarkMode(), [
    editor,
  ]);

  return (
    <div
      style={{
        position: "absolute",
        left: PAGE_BOUNDS.x,
        top: PAGE_BOUNDS.y,
        width: PAGE_BOUNDS.w,
        height: PAGE_BOUNDS.h,
        backgroundColor: isDarkMode ? "#1e1e20" : "#ffffff",
        boxShadow: isDarkMode
          ? "0 8px 30px rgba(0, 0, 0, 0.45)"
          : "0 8px 30px rgba(0, 0, 0, 0.12)",
        borderRadius: 4,
        pointerEvents: "none",
      }}
    />
  );
}
