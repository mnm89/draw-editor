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
  RectangleToolbarItem,
  NoteToolbarItem,
  AssetToolbarItem,
  TldrawUiMenuGroup,
} from "@draw-editor/core";
import { CoreGroupToolBar } from "./core-group";
import { ShapesGroupToolBar } from "./shapes-groups";
import { GeometryToolbarGroup } from "./geo-group";

export function Toolbar() {
  return (
    <DefaultToolbar maxItems={100}>
      <CoreGroupToolBar />
      <DrawToolbarItem />
      <TextToolbarItem />
      <EraserToolbarItem />
      <ShapesGroupToolBar />
      <GeometryToolbarGroup />
      <NoteToolbarItem />
      <AssetToolbarItem />
      <FrameToolbarItem />
      <TldrawUiMenuGroup id="math">
        <ToolbarItem tool="formula" />
        <ToolbarItem tool="function-plot" />
      </TldrawUiMenuGroup>
      {/*   <SelectToolbarItem />
      <HandToolbarItem />
     
  
      <ArrowToolbarItem />
     
      <ToolbarItem tool="formula" />

      <ToolbarItem tool="function-plot" />
    
      <LineToolbarItem />

       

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
