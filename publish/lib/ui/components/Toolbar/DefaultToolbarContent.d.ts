import { TLUiToolItem } from '../../hooks/useTools';
/** @public @react */
export declare function DefaultToolbarContent(): import("react").JSX.Element;
/** @public */
export declare function useIsToolSelected(tool: TLUiToolItem | undefined): boolean;
/** @public */
export interface ToolbarItemProps {
    tool: string;
}
/** @public @react */
export declare function ToolbarItem({ tool }: ToolbarItemProps): import("react").JSX.Element;
/** @public @react */
export declare function SelectToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function HandToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function DrawToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function EraserToolbarItem(): import("react").JSX.Element;
/**
 * Renders the comment tool if it has been registered (e.g. via `@draw-editor/commenting`) and commenting
 * is licensed. Renders nothing otherwise, so it's safe to include in the default toolbar for every
 * editor.
 *
 * @public @react
 */
export declare function CommentToolbarItem(): import("react").JSX.Element | null;
/** @public @react */
export declare function ArrowToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function TextToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function NoteToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function AssetToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function RectangleToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function EllipseToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function DiamondToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function TriangleToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function TrapezoidToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function RhombusToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function PentagonToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function HeartToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function HexagonToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function CloudToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function StarToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function OvalToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function XBoxToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function CheckBoxToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function ArrowLeftToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function ArrowUpToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function ArrowDownToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function ArrowRightToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function LineToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function HighlightToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function FrameToolbarItem(): import("react").JSX.Element;
/** @public @react */
export declare function LaserToolbarItem(): import("react").JSX.Element;
