import {
  TldrawUiButton,
  TldrawUiButtonIcon,
  TldrawUiGrid,
  TldrawUiPopover,
  TldrawUiPopoverContent,
  TldrawUiPopoverTrigger,
  ToolbarItem,
  useEditor,
  useTools,
  useTranslation,
  useValue,
} from "@draw-editor/core";

const CORE_GROUP_ITEMS = ["select", "hand", "highlight", "laser"];

export function CoreGroupToolBar() {
  const editor = useEditor();
  const msg = useTranslation();

  return (
    <TldrawUiPopover id="core-tools-popover">
      <TldrawUiPopoverTrigger>
        <TldrawUiButton
          type="tool"
          className="tlui-button tlui-button__tool"
          title={msg("tool-panel.core")}
        >
          <TldrawUiButtonIcon icon="core-tools" />
        </TldrawUiButton>
      </TldrawUiPopoverTrigger>

      <TldrawUiPopoverContent side="top" align="center" sideOffset={8}>
        <TldrawUiGrid>
          {CORE_GROUP_ITEMS.map((id) => (
            <ToolbarItem key={id} tool={id} />
          ))}
        </TldrawUiGrid>
      </TldrawUiPopoverContent>
    </TldrawUiPopover>
  );
}
