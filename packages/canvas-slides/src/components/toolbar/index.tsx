import {
  ArrowToolbarItem,
  DefaultToolbar,
  DrawToolbarItem,
  EraserToolbarItem,
  FrameToolbarItem,
  HandToolbarItem,
  LineToolbarItem,
  SelectToolbarItem,
  TextToolbarItem,
  ToolbarItem,
} from "@draw-editor/core";

export function Toolbar() {
  return (
    <DefaultToolbar maxItems={100}>
      <SelectToolbarItem />
      <HandToolbarItem />
      <DrawToolbarItem />
      <EraserToolbarItem />
      <ArrowToolbarItem />
      <TextToolbarItem />
      <ToolbarItem tool="formula" />

      <ToolbarItem tool="function-plot" />
      <FrameToolbarItem />
      <LineToolbarItem />

      {/*    <NoteToolbarItem />
      <AssetToolbarItem />

      <RectangleToolbarItem />
      <EllipseToolbarItem />
      <TriangleToolbarItem />
      <DiamondToolbarItem />

      <HexagonToolbarItem />
      <OvalToolbarItem />
      <RhombusToolbarItem />
      <StarToolbarItem />

      <CloudToolbarItem />
      <HeartToolbarItem />
      <XBoxToolbarItem />
      <CheckBoxToolbarItem />

      <ArrowLeftToolbarItem />
      <ArrowUpToolbarItem />
      <ArrowDownToolbarItem />
      <ArrowRightToolbarItem />

      <LineToolbarItem />
      <HighlightToolbarItem />
      <LaserToolbarItem /> */}
    </DefaultToolbar>
  );
}
