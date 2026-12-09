import {
  TldrawUiButton,
  TldrawUiButtonIcon,
  TldrawUiMenuGroup,
  TldrawUiPopover,
  TldrawUiPopoverContent,
  TldrawUiPopoverTrigger,
  useTranslation,
  ToolbarItem,
} from "@draw-editor/core";

const GEOMETRY_TOOL_IDS = [
  "ruler",
  "protractor",
  "set-square",
  "compass",
] as const;

export function GeometryToolbarGroup() {
  const msg = useTranslation();

  return (
    <TldrawUiMenuGroup id="geo">
      <TldrawUiPopover id="geometry-tools-popover">
        <TldrawUiPopoverTrigger>
          <TldrawUiButton
            type="tool"
            className="tlui-button tlui-button__tool"
            title={msg("tool-panel.geo")}
          >
            <TldrawUiButtonIcon icon="geo-tools" />
          </TldrawUiButton>
        </TldrawUiPopoverTrigger>

        <TldrawUiPopoverContent side="top" align="center">
          {GEOMETRY_TOOL_IDS.map((id) => (
            <ToolbarItem key={id} tool={id} />
          ))}
        </TldrawUiPopoverContent>
      </TldrawUiPopover>
    </TldrawUiMenuGroup>
  );
}
