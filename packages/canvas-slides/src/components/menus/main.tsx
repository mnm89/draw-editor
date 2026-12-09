import {
  DefaultMainMenu,
  EditSubmenu,
  LanguageMenu,
  TldrawUiMenuGroup,
  TldrawUiMenuItem,
  useEditor,
  ColorSchemeMenu,
  KeyboardShortcutsMenuItem,
} from "@draw-editor/core";
import { exportSlidesToPdf } from "../../utilities/export-pdf";

export function MainMenu() {
  const editor = useEditor();

  return (
    <DefaultMainMenu>
      <EditSubmenu />
      <TldrawUiMenuGroup id="theme-and-language">
        <ColorSchemeMenu />
        <LanguageMenu />
      </TldrawUiMenuGroup>
      <TldrawUiMenuGroup id="">
        <TldrawUiMenuItem
          id="export-pdf"
          label="Export (PDF)"
          icon="file"
          readonlyOk
          onSelect={() => exportSlidesToPdf(editor)}
        />
        <KeyboardShortcutsMenuItem />
      </TldrawUiMenuGroup>
    </DefaultMainMenu>
  );
}
