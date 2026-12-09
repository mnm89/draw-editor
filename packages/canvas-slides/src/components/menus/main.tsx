import {
  DefaultMainMenu,
  EditSubmenu,
  LanguageMenu,
  TldrawUiMenuGroup,
  TldrawUiMenuItem,
  useEditor,
  ColorSchemeMenu,
  KeyboardShortcutsMenuItem,
  DefaultMainMenuContent,
} from "@draw-editor/core";
import { exportSlidesToPdf } from "../../utilities/export-pdf";

export function MainMenu() {
  const editor = useEditor();

  return (
    <DefaultMainMenu>
      <DefaultMainMenuContent />
    </DefaultMainMenu>
  );
}
