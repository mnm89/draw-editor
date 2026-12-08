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
import { exportDeckToPdf } from "./export-actions";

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
          id="export-deck-pdf"
          label="Export (PDF)"
          icon="file"
          readonlyOk
          onSelect={() => exportDeckToPdf(editor)}
        />
        <KeyboardShortcutsMenuItem />
      </TldrawUiMenuGroup>
    </DefaultMainMenu>
  );
}
