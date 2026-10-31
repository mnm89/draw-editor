import * as _draw_editor_editor from '@draw-editor/editor';
import { Vec, TLDrawShapeSegment, VecModel, PerfectDashTerminal, VecLike, Geometry2dOptions, MatLike, Geometry2d, Geometry2dFilters, Group2d, Editor, TLShape, TLShapeId, TLEventInfo, TLPointerEventInfo, AssetUtil, TLBookmarkAsset, TLImageAsset, TLAssetId, TLVideoAsset, OverlayUtil, TLOverlay, BindingUtil, TLArrowBinding, TLArrowBindingProps, BindingOnCreateOptions, BindingOnChangeOptions, BindingOnShapeChangeOptions, BindingOnShapeIsolateOptions, OverlayOptionsWithDisplayValues, TLScribble, TLHandle, TLCursorType, TLSelectionHandle, RotateCorner, SnapIndicator, Atom, TLBookmarkShape, TLAsset, TLFileExternalAsset, TLFileReplaceExternalContent, TLContent, TLUrlExternalAsset, StateNode, TLStateNodeConstructor, BaseBoxShapeTool, TLTheme, Box, TLArrowShape, TLDefaultSizeStyle, TLArrowShapeArrowheadStyle, ShapeUtil, TLShapeUtilCanBindOpts, TLShapeUtilCanBeLaidOutOpts, TLHandleDragInfo, TLArrowShapeProps, TLResizeInfo, TLShapePartial, SvgExportContext, TLShapeUtilCanvasSvgDef, BaseBoxShapeUtil, Rectangle2d, TLBookmarkShapeProps, TLDrawShape, Polyline2d, Circle2d, TLDrawShapeProps, TLEmbedShape, TLEmbedShapeProps, TLFrameShape, BaseFrameLikeShapeUtil, TLShapeUtilConstructor, TLEditStartInfo, TLFrameShapeProps, TLClickEventInfo, TLGeoShape, HandleSnapGeometry, TLGeoShapeProps, TLHighlightShape, Polygon2d, TLHighlightShapeProps, TLImageShape, TLImageShapeProps, TLLineShape, TLLineShapePoint, TLNoteShape, IndexKey, TLNoteShapeProps, TLTextShape, TLGeometryOpts, TLVideoShape, TLKeyboardEventInfo, TLArrowShapeKind, ElbowArrowSnap, Result, ShapeWithCrop, TLCropInfo, TLShapeCrop, TLFontFace, ExtractShapeByProps, TLRichText, TLThemeColors, RecursivePartial, TLUserId, ReadonlySharedStyleMap, TLEditorComponents, TldrawEditorBaseProps, TLTextOptions, TldrawEditorStoreProps, TLImageExportOptions, TLEditorSnapshot, TLStoreSnapshot, TLPageId, TLAnyShapeUtilConstructor, TLAnyBindingUtilConstructor, TLAssetStore, TldrawOptions, DebugFlag, StyleProp, SharedStyle, TiptapEditor, TLClipboardWriteInfo, TLExportType, RichTextFontVisitorState, SerializedSchema, UnknownRecord, MigrationFailureReason, TLSchema, TLStore } from '@draw-editor/editor';
export * from '@draw-editor/editor';
import * as react from 'react';
import react__default, { SVGProps, HTMLAttributes, ReactNode, ReactElement, ComponentType, CSSProperties } from 'react';
import * as _draw_editor_store from '@draw-editor/store';
import * as _draw_editor_validate from '@draw-editor/validate';
import * as _draw_editor_tlschema from '@draw-editor/tlschema';
import { TLShapeId as TLShapeId$1 } from '@draw-editor/tlschema';
import * as _draw_editor_utils from '@draw-editor/utils';
import { Extension, Extensions } from '@tiptap/core';
export { Extension, Extensions, JSONContent, Mark, Node, getSchema, mergeAttributes } from '@tiptap/core';
import { Node } from '@tiptap/pm/model';
import { StarterKitOptions } from '@tiptap/starter-kit';
export { TaskItem, TaskItemOptions, TaskList, TaskListOptions } from '@tiptap/extension-list';

/**
 * The options object for `getStroke` or `getStrokePoints`.
 *
 * @public
 */
interface StrokeOptions {
    /** The base size (diameter) of the stroke. */
    size?: number;
    /** The effect of pressure on the stroke's size. */
    thinning?: number;
    /** How much to soften the stroke's edges. */
    smoothing?: number;
    streamline?: number;
    /** An easing function to apply to each point's pressure. */
    easing?(pressure: number): number;
    /** Whether to simulate pressure based on velocity. */
    simulatePressure?: boolean;
    /** Cap, taper and easing for the start of the line. */
    start?: {
        cap?: boolean;
        taper?: number | boolean;
        easing?(distance: number): number;
    };
    /** Cap, taper and easing for the end of the line. */
    end?: {
        cap?: boolean;
        taper?: number | boolean;
        easing?(distance: number): number;
    };
    /** Whether to handle the points as a completed stroke. */
    last?: boolean;
}
/**
 * The points returned by `getStrokePoints`, and the input for `getStrokeOutlinePoints`
 *
 * @public
 */
interface StrokePoint {
    point: Vec;
    input: Vec;
    pressure: number;
    distance: number;
    runningLength: number;
    radius: number;
}

/** @public */
declare function getPointsFromDrawSegment(segment: TLDrawShapeSegment, scaleX: number, scaleY: number, points?: Vec[]): Vec[];
/** @public */
declare function getPointsFromDrawSegments(segments: TLDrawShapeSegment[], scaleX?: number, scaleY?: number): Vec[];

/** @public */
interface BasePathBuilderOpts {
    strokeWidth: number;
    forceSolid?: boolean;
    onlyFilled?: boolean;
    props?: SVGProps<SVGPathElement & SVGGElement>;
}
/** @public */
interface SolidPathBuilderOpts extends BasePathBuilderOpts {
    style: 'solid';
}
/** @public */
interface DashedPathBuilderOpts extends BasePathBuilderOpts {
    style: 'dashed' | 'dotted';
    snap?: number;
    end?: PerfectDashTerminal;
    start?: PerfectDashTerminal;
    lengthRatio?: number;
}
/** @public */
interface DrawPathBuilderDOpts {
    strokeWidth: number;
    randomSeed: string;
    offset?: number;
    roundness?: number;
    passes?: number;
    onlyFilled?: boolean;
}
/** @public */
interface DrawPathBuilderOpts extends BasePathBuilderOpts, DrawPathBuilderDOpts {
    style: 'draw';
}
/** @public */
interface NonePathBuilderOpts extends BasePathBuilderOpts {
    style: 'none';
}
/** @public */
type PathBuilderOpts = SolidPathBuilderOpts | DashedPathBuilderOpts | DrawPathBuilderOpts | NonePathBuilderOpts;
/** @public */
interface PathBuilderCommandOpts {
    /**
     * When converting to a draw-style line, how much offset from the original point should be
     * applied?
     */
    offset?: number;
    /**
     * When converting to a draw-style line, how much roundness should be applied to the end of this
     * line?
     */
    roundness?: number;
    /**
     * When converting to a dash- or dot-style line, should the current segment be merged with the
     * previous segment when calculating the dash pattern? This is false by default, meaning each
     * command will start/end on a dash/dot boundary.
     */
    mergeWithPrevious?: boolean;
}
/** @internal */
interface PathBuilderCommandInfo {
    tangentStart: VecModel;
    tangentEnd: VecModel;
    length: number;
}
/** @internal */
interface PathBuilderCommandBase {
    opts?: PathBuilderCommandOpts;
    x: number;
    y: number;
    isClose: boolean;
    _info?: PathBuilderCommandInfo;
}
/** @public */
interface PathBuilderLineOpts extends PathBuilderCommandOpts {
    geometry?: Omit<Geometry2dOptions, 'isClosed'> | false;
    dashStart?: PerfectDashTerminal;
    dashEnd?: PerfectDashTerminal;
}
/** @internal */
interface MoveToPathBuilderCommand extends PathBuilderCommandBase {
    type: 'move';
    closeIdx: number | null;
    opts?: PathBuilderLineOpts;
}
/** @internal */
interface LineToPathBuilderCommand extends PathBuilderCommandBase {
    type: 'line';
}
/** @internal */
interface CubicBezierToPathBuilderCommand extends PathBuilderCommandBase {
    type: 'cubic';
    cp1: VecModel;
    cp2: VecModel;
    resolution?: number;
}
/** @internal */
type PathBuilderCommand = MoveToPathBuilderCommand | LineToPathBuilderCommand | CubicBezierToPathBuilderCommand;
/** @public */
interface PathBuilderToDOpts {
    startIdx?: number;
    endIdx?: number;
    onlyFilled?: boolean;
}
/** @public */
declare class PathBuilder {
    static lineThroughPoints(points: VecLike[], opts?: PathBuilderLineOpts & {
        endOffsets?: number;
    }): PathBuilder;
    static cubicSplineThroughPoints(points: VecLike[], opts?: PathBuilderLineOpts & {
        endOffsets?: number;
    }): PathBuilder;
    constructor();
    /** @internal */
    commands: PathBuilderCommand[];
    private lastMoveTo;
    private assertHasMoveTo;
    moveTo(x: number, y: number, opts?: PathBuilderLineOpts): this;
    lineTo(x: number, y: number, opts?: PathBuilderCommandOpts): this;
    circularArcTo(radius: number, largeArcFlag: boolean, sweepFlag: boolean, x2: number, y2: number, opts?: PathBuilderCommandOpts): this;
    arcTo(rx: number, ry: number, largeArcFlag: boolean, sweepFlag: boolean, xAxisRotationRadians: number, x2: number, y2: number, opts?: PathBuilderCommandOpts): this;
    cubicBezierTo(x: number, y: number, cp1X: number, cp1Y: number, cp2X: number, cp2Y: number, opts?: PathBuilderCommandOpts): this;
    private cubicBezierToWithResolution;
    close(): this;
    /**
     * Return a new path with every point (including bezier control points) transformed by the given
     * affine matrix. Command metadata (fill, dash, close state, draw offsets, etc.) is preserved, so
     * this can be used to mirror, scale, translate, or otherwise transform a finished path while
     * keeping it renderable and hit-testable.
     *
     * @param mat - The affine matrix to apply to each point.
     */
    transform(mat: MatLike): PathBuilder;
    toD(opts?: PathBuilderToDOpts): string;
    toSvg(opts: PathBuilderOpts): react.JSX.Element | null;
    toPath2D(opts: PathBuilderOpts): Path2D;
    toGeometry(): PathBuilderGeometry2d | Group2d;
    private toSolidSvg;
    private toDashedSvg;
    private toDrawSvg;
    toDrawD(opts: DrawPathBuilderDOpts): string;
    private calculateSegmentLength;
    /** @internal */
    getCommands(): readonly PathBuilderCommand[];
    /** @internal */
    getCommandInfo(): (PathBuilderCommandInfo | undefined)[];
}
/** @public */
declare class PathBuilderGeometry2d extends Geometry2d {
    private readonly path;
    private readonly startIdx;
    private readonly endIdx;
    constructor(path: PathBuilder, startIdx: number, endIdx: number, options: Geometry2dOptions);
    private _segments;
    getSegments(): Geometry2d[];
    getVertices(filters: Geometry2dFilters): Vec[];
    nearestPoint(point: VecLike, _filters?: Geometry2dFilters): Vec;
    hitTestLineSegment(A: VecLike, B: VecLike, distance?: number, filters?: Geometry2dFilters): boolean;
    getSvgPathData(): string;
}

/** @public */
declare function usePrefersReducedMotion(): boolean;

/**
 * Start editing a shape that has rich text, such as text, note, geo, or arrow shapes.
 * This will enter the editing state for the shape and optionally select all the text.
 *
 * @param editor - The editor instance.
 * @param shapeOrId - The shape to start editing. This shape must have a richText property with a TLRichText value.
 * @param options - Options: selectAll or info (TLEventInfo)
 *
 * @public
 */
declare function startEditingShapeWithRichText(editor: Editor, shapeOrId: TLShape | TLShapeId, options?: {
    selectAll?: boolean;
    info?: TLEventInfo;
}): void;

/** @public @react */
declare const DefaultA11yAnnouncer: react.MemoExoticComponent<() => "" | react.JSX.Element | undefined>;
/** @public */
declare function useSelectedShapesAnnouncer(): void;

/** @public @react */
declare function AccessibilityMenu(): react.JSX.Element;

/** @public @react */
declare function ColorSchemeMenu(): react.JSX.Element;

/** @public @react */
declare function DefaultFollowingIndicator(): react.JSX.Element | null;

/** @public @react */
declare const DefaultDialogs: react.MemoExoticComponent<() => react.JSX.Element[]>;

/** @public */
interface TldrawUiOrientationContext {
    orientation: 'horizontal' | 'vertical';
    tooltipSide: 'top' | 'right' | 'bottom' | 'left';
}
/** @public */
interface TldrawUiOrientationProviderProps {
    children: ReactNode;
    orientation: 'horizontal' | 'vertical';
    tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
}
/** @public @react */
declare function TldrawUiOrientationProvider({ children, orientation, tooltipSide, }: TldrawUiOrientationProviderProps): react.JSX.Element;
/** @public */
declare function useTldrawUiOrientation(): TldrawUiOrientationContext;
/** @public */
interface TLUiLayoutProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
    asChild?: boolean;
}
/**
 * A row, usually of UI controls like buttons, select dropdown, checkboxes, etc.
 *
 * @public @react
 */
declare const TldrawUiRow: react.ForwardRefExoticComponent<TLUiLayoutProps & react.RefAttributes<HTMLDivElement>>;
/**
 * A column, usually of UI controls like buttons, select dropdown, checkboxes, etc.
 *
 * @public @react
 */
declare const TldrawUiColumn: react.ForwardRefExoticComponent<TLUiLayoutProps & react.RefAttributes<HTMLDivElement>>;
/**
 * A tight grid 4 elements wide, usually of UI controls like buttons, select dropdown, checkboxes,
 * etc.
 *
 * @public @react */
declare const TldrawUiGrid: react.ForwardRefExoticComponent<TLUiLayoutProps & react.RefAttributes<HTMLDivElement>>;

/** @public */
type TLUiEventSource = 'menu' | 'main-menu' | 'context-menu' | 'zoom-menu' | 'document-name' | 'navigation-zone' | 'quick-actions' | 'actions-menu' | 'kbd' | 'debug-panel' | 'page-menu' | 'share-menu' | 'export-menu' | 'toolbar' | 'people-menu' | 'dialog' | 'help-menu' | 'helper-buttons' | 'style-panel' | 'rich-text-menu' | 'image-toolbar' | 'video-toolbar' | 'unknown';
/** @public */
interface TLUiEventMap {
    undo: null;
    redo: null;
    'change-language': {
        locale: string;
    };
    'change-page': {
        direction?: 'prev' | 'next';
    };
    'select-adjacent-shape': {
        direction: 'prev' | 'next' | 'left' | 'right' | 'up' | 'down';
    };
    'delete-page': null;
    'duplicate-page': null;
    'move-page': null;
    'new-page': null;
    'rename-page': null;
    'move-to-page': null;
    'move-to-new-page': null;
    'rename-document': null;
    'group-shapes': null;
    'ungroup-shapes': null;
    'frame-selection': null;
    'remove-frame': null;
    'fit-frame-to-content': null;
    'convert-to-embed': null;
    'convert-to-bookmark': null;
    'open-embed-link': null;
    'toggle-auto-size': null;
    'copy-as': {
        format: 'svg' | 'png' | 'json';
    };
    'export-as': {
        format: 'svg' | 'png' | 'json';
    };
    'export-all-as': {
        format: 'svg' | 'png' | 'json';
    };
    'download-original': null;
    'edit-link': null;
    'insert-embed': null;
    'insert-media': null;
    'replace-media': null;
    'image-manipulate': null;
    'alt-text-start': null;
    'set-alt-text': null;
    'align-shapes': {
        operation: 'left' | 'center-horizontal' | 'right' | 'top' | 'center-vertical' | 'bottom';
    };
    'duplicate-shapes': null;
    'pack-shapes': null;
    'stack-shapes': {
        operation: 'horizontal' | 'vertical';
    };
    'flip-shapes': {
        operation: 'horizontal' | 'vertical';
    };
    'distribute-shapes': {
        operation: 'horizontal' | 'vertical';
    };
    'stretch-shapes': {
        operation: 'horizontal' | 'vertical';
    };
    'reorder-shapes': {
        operation: 'toBack' | 'toFront' | 'forward' | 'backward';
    };
    'delete-shapes': null;
    'select-all-shapes': null;
    'select-none-shapes': null;
    'rotate-ccw': {
        fine: boolean;
    };
    'rotate-cw': {
        fine: boolean;
    };
    'zoom-in': {
        towardsCursor: boolean;
    };
    'zoom-out': {
        towardsCursor: boolean;
    };
    'zoom-to-fit': null;
    'zoom-to-selection': null;
    'reset-zoom': null;
    'zoom-into-view': null;
    'zoom-to-content': null;
    'open-menu': {
        id: string;
    };
    'close-menu': {
        id: string;
    };
    'create-new-project': null;
    'save-project-to-file': null;
    'open-file': null;
    'select-tool': {
        id: string;
    };
    print: null;
    copy: null;
    paste: null;
    cut: null;
    'set-style': {
        id: string;
        value: string | number;
    };
    'toggle-transparent': null;
    'toggle-snap-mode': null;
    'toggle-tool-lock': null;
    'toggle-grid-mode': null;
    'toggle-wrap-mode': null;
    'toggle-focus-mode': null;
    'input-mode': {
        value: string;
    };
    'toggle-invert-zoom': null;
    'toggle-debug-mode': null;
    'toggle-dynamic-size-mode': null;
    'toggle-paste-at-cursor': null;
    'toggle-lock': null;
    'toggle-reduce-motion': null;
    'toggle-keyboard-shortcuts': null;
    'enhanced-a11y-mode': null;
    'toggle-edge-scrolling': null;
    'color-scheme': {
        value: string;
    };
    'exit-pen-mode': null;
    'start-following': null;
    'stop-following': null;
    'set-color': null;
    'change-user-name': null;
    'open-cursor-chat': null;
    'zoom-tool': null;
    'unlock-all': null;
    'enlarge-shapes': null;
    'shrink-shapes': null;
    'flatten-to-image': null;
    'a11y-repeat-shape-announce': null;
    'open-url': {
        destinationUrl: string;
    };
    'open-context-menu': null;
    'adjust-shape-styles': null;
    'copy-link': null;
    'drag-tool': {
        id: string;
    };
    'image-replace': null;
    'video-replace': null;
    'open-kbd-shortcuts': null;
    'rich-text': {
        operation: 'bold' | 'strike' | 'link' | 'link-edit' | 'link-visit' | 'link-remove' | 'heading' | 'bulletList';
    };
    edit: null;
    'copy-hovered-styles': null;
}
/** @public */
type TLUiEventData<K> = K extends null ? {
    source: TLUiEventSource;
} : {
    source: TLUiEventSource;
} & K;
/** @public */
type TLUiEventHandler = <T extends keyof TLUiEventMap>(name: T, data: TLUiEventData<TLUiEventMap[T]>) => void;
/** @public */
type TLUiEventContextType = TLUiEventHandler;
/** @public */
interface EventsProviderProps {
    onEvent?: TLUiEventHandler;
    children: react.ReactNode;
}
/** @public @react */
declare function TldrawUiEventsProvider({ onEvent, children }: EventsProviderProps): react.JSX.Element;
/** @public */
declare function useUiEvents(): TLUiEventContextType;

/** @public */
type TLUiIconType = 'align-bottom' | 'align-center-horizontal' | 'align-center-vertical' | 'align-left' | 'align-right' | 'align-top' | 'alt' | 'arrow-arc' | 'arrow-cycle' | 'arrow-elbow' | 'arrow-left' | 'arrowhead-arrow' | 'arrowhead-bar' | 'arrowhead-diamond' | 'arrowhead-dot' | 'arrowhead-none' | 'arrowhead-square' | 'arrowhead-triangle-inverted' | 'arrowhead-triangle' | 'blob' | 'bold' | 'bookmark' | 'bring-forward' | 'bring-to-front' | 'broken' | 'bulletList' | 'check-circle' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevrons-ne' | 'chevrons-sw' | 'clipboard-copied' | 'clipboard-copy' | 'closed' | 'code' | 'color' | 'comment' | 'corners' | 'crop' | 'cross-2' | 'cross-circle' | 'dash-dashed' | 'dash-dotted' | 'dash-draw' | 'dash-solid' | 'disconnected' | 'discord' | 'distribute-horizontal' | 'distribute-vertical' | 'dot' | 'dots-horizontal' | 'dots-vertical' | 'download' | 'drag-handle-dots' | 'duplicate' | 'edit' | 'external-link' | 'fill-fill' | 'fill-lined-fill' | 'fill-none' | 'fill-pattern' | 'fill-semi' | 'fill-solid' | 'follow' | 'following' | 'font-draw' | 'font-mono' | 'font-sans' | 'font-serif' | 'geo-arrow-down' | 'geo-arrow-left' | 'geo-arrow-right' | 'geo-arrow-up' | 'geo-check-box' | 'geo-cloud' | 'geo-diamond' | 'geo-ellipse' | 'geo-heart' | 'geo-hexagon' | 'geo-octagon' | 'geo-oval' | 'geo-pentagon' | 'geo-rectangle' | 'geo-rhombus-2' | 'geo-rhombus' | 'geo-star' | 'geo-trapezoid' | 'geo-triangle' | 'geo-x-box' | 'github' | 'group' | 'heading' | 'help-circle' | 'highlight' | 'horizontal-align-end' | 'horizontal-align-middle' | 'horizontal-align-start' | 'info-circle' | 'italic' | 'leading' | 'link' | 'list' | 'lock' | 'manual' | 'menu' | 'minus' | 'mixed' | 'pack' | 'plus' | 'question-mark-circle' | 'question-mark' | 'redo' | 'reset-zoom' | 'rotate-ccw' | 'rotate-cw' | 'send-backward' | 'send-to-back' | 'share-1' | 'size-extra-large' | 'size-large' | 'size-medium' | 'size-small' | 'spline-cubic' | 'spline-line' | 'stack-horizontal' | 'stack-vertical' | 'status-offline' | 'stretch-horizontal' | 'stretch-vertical' | 'strike' | 'text-align-center' | 'text-align-left' | 'text-align-right' | 'toggle-off' | 'toggle-on' | 'tool-arrow' | 'tool-eraser' | 'tool-frame' | 'tool-hand' | 'tool-highlight' | 'tool-laser' | 'tool-line' | 'tool-media' | 'tool-note' | 'tool-pencil' | 'tool-pointer' | 'tool-screenshot' | 'tool-text' | 'trash' | 'twitter' | 'underline' | 'undo' | 'ungroup' | 'unlock' | 'vertical-align-end' | 'vertical-align-middle' | 'vertical-align-start' | 'warning-triangle' | 'zoom-in' | 'zoom-out';
/** @public */
declare const iconTypes: readonly ["align-bottom", "align-center-horizontal", "align-center-vertical", "align-left", "align-right", "align-top", "alt", "arrow-arc", "arrow-cycle", "arrow-elbow", "arrow-left", "arrowhead-arrow", "arrowhead-bar", "arrowhead-diamond", "arrowhead-dot", "arrowhead-none", "arrowhead-square", "arrowhead-triangle-inverted", "arrowhead-triangle", "blob", "bold", "bookmark", "bring-forward", "bring-to-front", "broken", "bulletList", "check-circle", "check", "chevron-down", "chevron-left", "chevron-right", "chevron-up", "chevrons-ne", "chevrons-sw", "clipboard-copied", "clipboard-copy", "closed", "code", "color", "comment", "corners", "crop", "cross-2", "cross-circle", "dash-dashed", "dash-dotted", "dash-draw", "dash-solid", "disconnected", "discord", "distribute-horizontal", "distribute-vertical", "dot", "dots-horizontal", "dots-vertical", "download", "drag-handle-dots", "duplicate", "edit", "external-link", "fill-fill", "fill-lined-fill", "fill-none", "fill-pattern", "fill-semi", "fill-solid", "follow", "following", "font-draw", "font-mono", "font-sans", "font-serif", "geo-arrow-down", "geo-arrow-left", "geo-arrow-right", "geo-arrow-up", "geo-check-box", "geo-cloud", "geo-diamond", "geo-ellipse", "geo-heart", "geo-hexagon", "geo-octagon", "geo-oval", "geo-pentagon", "geo-rectangle", "geo-rhombus-2", "geo-rhombus", "geo-star", "geo-trapezoid", "geo-triangle", "geo-x-box", "github", "group", "heading", "help-circle", "highlight", "horizontal-align-end", "horizontal-align-middle", "horizontal-align-start", "info-circle", "italic", "leading", "link", "list", "lock", "manual", "menu", "minus", "mixed", "pack", "plus", "question-mark-circle", "question-mark", "redo", "reset-zoom", "rotate-ccw", "rotate-cw", "send-backward", "send-to-back", "share-1", "size-extra-large", "size-large", "size-medium", "size-small", "spline-cubic", "spline-line", "stack-horizontal", "stack-vertical", "status-offline", "stretch-horizontal", "stretch-vertical", "strike", "text-align-center", "text-align-left", "text-align-right", "toggle-off", "toggle-on", "tool-arrow", "tool-eraser", "tool-frame", "tool-hand", "tool-highlight", "tool-laser", "tool-line", "tool-media", "tool-note", "tool-pencil", "tool-pointer", "tool-screenshot", "tool-text", "trash", "twitter", "underline", "undo", "ungroup", "unlock", "vertical-align-end", "vertical-align-middle", "vertical-align-start", "warning-triangle", "zoom-in", "zoom-out"];

/** @public */
type TLUiIconJsx = ReactElement<React.HTMLAttributes<HTMLDivElement>>;
/** @public */
interface TLUiIconProps extends React.HTMLAttributes<HTMLDivElement> {
    icon: TLUiIconType | Exclude<string, TLUiIconType> | TLUiIconJsx;
    label: string;
    small?: boolean;
    tiny?: boolean;
    color?: string;
    children?: undefined;
    invertIcon?: boolean;
    crossOrigin?: 'anonymous' | 'use-credentials';
}
/** @public @react */
declare const TldrawUiIcon: react.MemoExoticComponent<({ label, small, invertIcon, icon, tiny, color, className, ...props }: TLUiIconProps) => react.JSX.Element>;

/** @public */
interface TLUiMenuCheckboxItemProps<TranslationKey extends string = string, IconType extends string = string> {
    icon?: IconType | TLUiIconJsx;
    id: string;
    kbd?: string;
    title?: string;
    label?: TranslationKey | {
        [key: string]: TranslationKey;
    };
    lang?: string;
    readonlyOk?: boolean;
    onSelect(source: TLUiEventSource): Promise<void> | void;
    toggle?: boolean;
    checked?: boolean;
    disabled?: boolean;
}
/** @public @react */
declare function TldrawUiMenuCheckboxItem<TranslationKey extends string = string, IconType extends string = string>({ id, kbd, label, lang, readonlyOk, onSelect, toggle, disabled, checked, }: TLUiMenuCheckboxItemProps<TranslationKey, IconType>): react.JSX.Element | null;

/** @public */
type TLUiMenuActionCheckboxItemProps = {
    actionId?: string;
} & Pick<TLUiMenuCheckboxItemProps, 'disabled' | 'checked' | 'toggle'>;
/** @public @react */
declare function TldrawUiMenuActionCheckboxItem({ actionId, ...rest }: TLUiMenuActionCheckboxItemProps): react.JSX.Element | null;

/** @public */
interface TLUiMenuItemProps<TranslationKey extends string = string, IconType extends string = string> {
    id: string;
    /**
     * The icon to display on the item. Icons are only shown in certain menu types.
     */
    icon?: IconType | TLUiIconJsx;
    /**
     * An icon to display to the left of the menu item.
     */
    iconLeft?: IconType | TLUiIconJsx;
    /**
     * The keyboard shortcut to display on the item.
     */
    kbd?: string;
    /**
     * The label to display on the item. If it's a string, it will be translated. If it's an object, the keys will be used as the language keys and the values will be translated.
     */
    label?: TranslationKey | {
        [key: string]: TranslationKey;
    };
    /**
     * If the editor is in readonly mode and the item is not marked as readonlyok, it will not be rendered.
     */
    readonlyOk?: boolean;
    /**
     * The function to call when the item is clicked.
     */
    onSelect(source: TLUiEventSource): Promise<void> | void;
    /**
     * Whether this item should be disabled.
     */
    disabled?: boolean;
    /**
     * Prevent the menu from closing when the item is clicked
     */
    noClose?: boolean;
    /**
     * Whether to show a spinner on the item.
     */
    spinner?: boolean;
    /**
     * Whether the item is selected.
     */
    isSelected?: boolean;
    /**
     * The function to call when the item is dragged. If this is provided, the item will be draggable.
     */
    onDragStart?(source: TLUiEventSource, info: TLPointerEventInfo): void;
}
/** @public @react */
declare function TldrawUiMenuItem<TranslationKey extends string = string, IconType extends string = string>({ disabled, spinner, readonlyOk, id, kbd, label, icon, iconLeft, onSelect, noClose, isSelected, onDragStart, }: TLUiMenuItemProps<TranslationKey, IconType>): react.JSX.Element | null;

/** @public */
type TLUiMenuActionItemProps = {
    actionId?: string;
} & Partial<Pick<TLUiMenuItemProps, 'disabled' | 'isSelected' | 'noClose' | 'onSelect'>>;
/** @public @react */
declare function TldrawUiMenuActionItem({ actionId, ...rest }: TLUiMenuActionItemProps): react.JSX.Element | null;

/** @public */
type TLUiMenuToolItemProps = {
    toolId?: string;
} & Pick<TLUiMenuItemProps, 'isSelected' | 'disabled'>;
/** @public @react */
declare function TldrawUiMenuToolItem({ toolId, ...rest }: TLUiMenuToolItemProps): react.JSX.Element | null;

/** @public @react */
declare const DefaultToasts: react.MemoExoticComponent<() => react.JSX.Element>;

/** @public */
type TLUiTranslationKey = 'action.toggle-auto-pan' | 'action.toggle-auto-zoom' | 'action.toggle-auto-none' | 'action.toggle-mouse' | 'action.toggle-trackpad' | 'action.convert-to-bookmark' | 'action.convert-to-embed' | 'action.open-embed-link' | 'action.align-bottom' | 'action.align-center-horizontal' | 'action.align-center-vertical' | 'action.align-center-horizontal.short' | 'action.align-center-vertical.short' | 'action.align-left' | 'action.align-right' | 'action.align-top' | 'action.back-to-content' | 'action.bring-forward' | 'action.bring-to-front' | 'action.copy-as-json.short' | 'action.copy-as-json' | 'action.copy-as-png.short' | 'action.copy-as-png' | 'action.copy-as-svg.short' | 'action.copy-as-svg' | 'action.copy' | 'action.copy-hovered-styles' | 'action.cut' | 'action.delete' | 'action.unlock-all' | 'action.distribute-horizontal' | 'action.distribute-vertical' | 'action.distribute-horizontal.short' | 'action.distribute-vertical.short' | 'action.download-original' | 'action.duplicate' | 'action.edit-link' | 'action.exit-pen-mode' | 'action.export-as-png.short' | 'action.export-as-png' | 'action.export-as-svg.short' | 'action.export-as-svg' | 'action.export-all-as-png.short' | 'action.export-all-as-png' | 'action.export-all-as-svg.short' | 'action.export-all-as-svg' | 'action.fit-frame-to-content' | 'action.flip-horizontal' | 'action.flip-vertical' | 'action.flip-horizontal.short' | 'action.flip-vertical.short' | 'action.fork-project' | 'action.fork-project-on-tldraw' | 'action.frame-selection' | 'action.group' | 'action.insert-embed' | 'action.insert-media' | 'action.leave-shared-project' | 'action.new-project' | 'action.new-shared-project' | 'action.open-cursor-chat' | 'action.open-kbd-shortcuts' | 'action.open-file' | 'action.pack' | 'action.paste' | 'action.paste-error-title' | 'action.paste-error-description' | 'action.print' | 'action.redo' | 'action.remove-frame' | 'action.rename' | 'action.rotate-ccw' | 'action.rotate-cw' | 'action.save-copy' | 'action.select-all' | 'action.select-none' | 'action.send-backward' | 'action.send-to-back' | 'action.share-project' | 'action.stack-horizontal' | 'action.stack-vertical' | 'action.stack-horizontal.short' | 'action.stack-vertical.short' | 'action.stop-following' | 'action.stretch-horizontal' | 'action.stretch-vertical' | 'action.stretch-horizontal.short' | 'action.stretch-vertical.short' | 'action.toggle-auto-size' | 'action.toggle-dark-mode.menu' | 'action.toggle-dark-mode' | 'action.toggle-paste-at-cursor.menu' | 'action.toggle-paste-at-cursor' | 'action.toggle-wrap-mode.menu' | 'action.toggle-wrap-mode' | 'action.toggle-reduce-motion.menu' | 'action.toggle-reduce-motion' | 'action.toggle-keyboard-shortcuts.menu' | 'action.toggle-keyboard-shortcuts' | 'action.enhanced-a11y-mode.menu' | 'action.enhanced-a11y-mode' | 'action.toggle-edge-scrolling.menu' | 'action.toggle-edge-scrolling' | 'action.toggle-invert-zoom.menu' | 'action.toggle-invert-zoom' | 'action.toggle-debug-mode.menu' | 'action.toggle-debug-mode' | 'action.toggle-focus-mode.menu' | 'action.toggle-focus-mode' | 'action.toggle-dynamic-size-mode.menu' | 'action.toggle-dynamic-size-mode' | 'action.toggle-grid.menu' | 'action.toggle-grid' | 'action.toggle-lock' | 'action.flatten-to-image' | 'action.toggle-snap-mode.menu' | 'action.toggle-snap-mode' | 'action.toggle-tool-lock.menu' | 'action.toggle-tool-lock' | 'action.toggle-transparent.context-menu' | 'action.toggle-transparent.menu' | 'action.toggle-transparent' | 'action.undo' | 'action.ungroup' | 'action.zoom-in' | 'action.zoom-out' | 'action.zoom-to-100' | 'action.zoom-to-fit' | 'action.zoom-to-selection' | 'action.zoom-quick' | 'action.select-zoom-tool' | 'assets.files.size-too-big' | 'assets.files.maximum-size' | 'assets.files.type-not-allowed' | 'assets.files.upload-failed' | 'assets.files.amount-too-many' | 'assets.url.failed' | 'theme.dark' | 'theme.light' | 'theme.system' | 'color-style.white' | 'color-style.black' | 'color-style.blue' | 'color-style.green' | 'color-style.grey' | 'color-style.light-blue' | 'color-style.light-green' | 'color-style.light-red' | 'color-style.light-violet' | 'color-style.orange' | 'color-style.red' | 'color-style.violet' | 'color-style.yellow' | 'fill-style.none' | 'document.default-name' | 'fill-style.semi' | 'fill-style.solid' | 'fill-style.pattern' | 'fill-style.fill' | 'fill-style.lined-fill' | 'dash-style.dashed' | 'dash-style.dotted' | 'dash-style.draw' | 'dash-style.solid' | 'size-style.s' | 'size-style.m' | 'size-style.l' | 'size-style.xl' | 'opacity-style.0.1' | 'opacity-style.0.25' | 'opacity-style.0.5' | 'opacity-style.0.75' | 'opacity-style.1' | 'font-style.draw' | 'font-style.sans' | 'font-style.serif' | 'font-style.mono' | 'align-style.start' | 'align-style.middle' | 'align-style.end' | 'align-style.justify' | 'verticalAlign-style.start' | 'verticalAlign-style.middle' | 'verticalAlign-style.end' | 'geo-style.arrow-down' | 'geo-style.arrow-left' | 'geo-style.arrow-right' | 'geo-style.arrow-up' | 'geo-style.cloud' | 'geo-style.diamond' | 'geo-style.ellipse' | 'geo-style.heart' | 'geo-style.hexagon' | 'geo-style.octagon' | 'geo-style.oval' | 'geo-style.pentagon' | 'geo-style.rectangle' | 'geo-style.rhombus' | 'geo-style.rhombus-2' | 'geo-style.star' | 'geo-style.trapezoid' | 'geo-style.triangle' | 'geo-style.x-box' | 'geo-style.check-box' | 'arrowheadStart-style.none' | 'arrowheadStart-style.arrow' | 'arrowheadStart-style.bar' | 'arrowheadStart-style.diamond' | 'arrowheadStart-style.dot' | 'arrowheadStart-style.inverted' | 'arrowheadStart-style.pipe' | 'arrowheadStart-style.square' | 'arrowheadStart-style.triangle' | 'arrowheadEnd-style.none' | 'arrowheadEnd-style.arrow' | 'arrowheadEnd-style.bar' | 'arrowheadEnd-style.diamond' | 'arrowheadEnd-style.dot' | 'arrowheadEnd-style.inverted' | 'arrowheadEnd-style.pipe' | 'arrowheadEnd-style.square' | 'arrowheadEnd-style.triangle' | 'spline-style.line' | 'spline-style.cubic' | 'arrow-kind-style.arc' | 'arrow-kind-style.elbow' | 'tool.select' | 'tool.hand' | 'tool.draw' | 'tool.eraser' | 'tool.arrow-down' | 'tool.arrow-left' | 'tool.arrow-right' | 'tool.arrow-up' | 'tool.arrow' | 'tool.cloud' | 'tool.diamond' | 'tool.ellipse' | 'tool.heart' | 'tool.hexagon' | 'tool.highlight' | 'tool.line' | 'tool.octagon' | 'tool.oval' | 'tool.pentagon' | 'tool.rectangle' | 'tool.rhombus' | 'tool.star' | 'tool.trapezoid' | 'tool.triangle' | 'tool.x-box' | 'tool.check-box' | 'tool.media' | 'tool.frame' | 'tool.note' | 'tool.laser' | 'tool.embed' | 'tool.text' | 'tool.pointer-down' | 'tool.image-zoom' | 'tool.replace-media' | 'tool.flip-horz' | 'tool.flip-vert' | 'tool.rotate-cw' | 'tool.aspect-ratio' | 'tool.aspect-ratio.original' | 'tool.aspect-ratio.square' | 'tool.aspect-ratio.circle' | 'tool.aspect-ratio.landscape' | 'tool.aspect-ratio.portrait' | 'tool.aspect-ratio.wide' | 'tool.image-toolbar-title' | 'tool.image-crop' | 'tool.image-crop-confirm' | 'tool.media-alt-text' | 'tool.media-alt-text-desc' | 'tool.media-alt-text-confirm' | 'tool.rich-text-bold' | 'tool.rich-text-italic' | 'tool.rich-text-code' | 'tool.rich-text-highlight' | 'tool.rich-text-strikethrough' | 'tool.rich-text-link' | 'tool.rich-text-link-visit' | 'tool.rich-text-link-remove' | 'tool.rich-text-header' | 'tool.rich-text-bulletList' | 'tool.rich-text-toolbar-title' | 'tool.rich-text-orderedList' | 'tool.bookmark' | 'a11y.status' | 'a11y.skip-to-main-content' | 'a11y.shape-index' | 'a11y.shape-image' | 'a11y.shape-video' | 'a11y.multiple-shapes' | 'a11y.select-shape' | 'a11y.select-shape-direction' | 'a11y.enter-leave-container' | 'a11y.repeat-shape' | 'a11y.move-shape' | 'a11y.move-shape-faster' | 'a11y.rotate-shape-cw' | 'a11y.rotate-shape-ccw' | 'a11y.rotate-shape-cw-fine' | 'a11y.rotate-shape-ccw-fine' | 'a11y.enlarge-shape' | 'a11y.shrink-shape' | 'a11y.pan-camera' | 'a11y.adjust-shape-styles' | 'a11y.open-context-menu' | 'a11y.open-keyboard-shortcuts' | 'menu.title' | 'menu.theme' | 'menu.color-theme' | 'menu.accessibility' | 'menu.copy-as' | 'menu.edit' | 'menu.export-as' | 'menu.file' | 'menu.language' | 'menu.preferences' | 'menu.view' | 'menu.input-device' | 'context-menu.title' | 'context-menu.edit' | 'context-menu.arrange' | 'context-menu.copy-as' | 'context-menu.export-as' | 'context-menu.export-all-as' | 'context-menu.move-to-page' | 'context-menu.reorder' | 'page-menu.title' | 'page-menu.create-new-page' | 'page-menu.max-pages-reached' | 'page-menu.new-page-initial-name' | 'page-menu.edit-start' | 'page-menu.edit-done' | 'page-menu.go-to-page' | 'page-menu.resize' | 'page-menu.submenu.rename' | 'page-menu.submenu.duplicate-page' | 'page-menu.submenu.title' | 'page-menu.submenu.move-down' | 'page-menu.submenu.move-up' | 'page-menu.submenu.delete' | 'share-menu.title' | 'share-menu.save-note' | 'share-menu.fork-note' | 'share-menu.share-project' | 'share-menu.copy-link' | 'share-menu.create-snapshot-link' | 'share-menu.snapshot-link-note' | 'share-menu.copy-readonly-link' | 'share-menu.offline-note' | 'share-menu.copy-link-note' | 'share-menu.copy-readonly-link-note' | 'share-menu.project-too-large' | 'share-menu.upload-failed' | 'share-menu.creating-project' | 'share-menu.copied' | 'document-name-menu.copy-link' | 'status.offline' | 'people-menu.title' | 'people-menu.change-name' | 'people-menu.avatar-color' | 'people-menu.change-color' | 'people-menu.follow' | 'people-menu.following' | 'people-menu.leading' | 'people-menu.user' | 'people-menu.invite' | 'people-menu.anonymous-user' | 'help-menu.import-tldr-file' | 'help-menu.title' | 'help-menu.about' | 'help-menu.discord' | 'help-menu.github' | 'help-menu.keyboard-shortcuts' | 'help-menu.twitter' | 'help-menu.terms' | 'help-menu.privacy' | 'actions-menu.title' | 'edit-link-dialog.title' | 'edit-link-dialog.invalid-url' | 'edit-link-dialog.detail' | 'edit-link-dialog.url' | 'edit-link-dialog.clear' | 'edit-link-dialog.save' | 'edit-link-dialog.cancel' | 'edit-link-dialog.external-link' | 'embed-dialog.title' | 'embed-dialog.back' | 'embed-dialog.create' | 'embed-dialog.cancel' | 'embed-dialog.url' | 'embed-dialog.instruction' | 'embed-dialog.invalid-url' | 'shortcuts-dialog.title' | 'shortcuts-dialog.edit' | 'shortcuts-dialog.file' | 'shortcuts-dialog.preferences' | 'shortcuts-dialog.tools' | 'shortcuts-dialog.transform' | 'shortcuts-dialog.view' | 'shortcuts-dialog.collaboration' | 'shortcuts-dialog.a11y' | 'shortcuts-dialog.text-formatting' | 'shortcuts-dialog.disabled-notice' | 'style-panel.title' | 'style-panel.align' | 'style-panel.label-align' | 'style-panel.vertical-align' | 'style-panel.position' | 'style-panel.arrowheads' | 'style-panel.arrowhead-start' | 'style-panel.arrowhead-end' | 'style-panel.arrow-kind' | 'style-panel.color' | 'style-panel.dash' | 'style-panel.fill' | 'style-panel.font' | 'style-panel.geo' | 'style-panel.mixed' | 'style-panel.opacity' | 'style-panel.size' | 'style-panel.spline' | 'style-panel.selected' | 'tool-panel.title' | 'tool-panel.more' | 'navigation-zone.title' | 'navigation-zone.minimap' | 'navigation-zone.toggle-minimap' | 'navigation-zone.zoom' | 'focus-mode.toggle-focus-mode' | 'toast.close' | 'toast.success' | 'toast.error' | 'toast.info' | 'toast.warning' | 'file-system.file-open-error.title' | 'file-system.file-open-error.not-a-tldraw-file' | 'file-system.file-open-error.file-format-version-too-new' | 'file-system.file-open-error.generic-corrupted-file' | 'file-system.confirm-open.title' | 'file-system.confirm-open.description' | 'file-system.confirm-open.cancel' | 'file-system.confirm-open.open' | 'file-system.confirm-open.dont-show-again' | 'file-system.confirm-clear.title' | 'file-system.confirm-clear.description' | 'file-system.confirm-clear.cancel' | 'file-system.confirm-clear.continue' | 'file-system.confirm-clear.dont-show-again' | 'file-system.shared-document-file-open-error.title' | 'file-system.shared-document-file-open-error.description' | 'sharing.confirm-leave.title' | 'sharing.confirm-leave.description' | 'sharing.confirm-leave.cancel' | 'sharing.confirm-leave.leave' | 'sharing.confirm-leave.dont-show-again' | 'toast.error.export-fail.title' | 'toast.error.export-fail.desc' | 'toast.error.copy-fail.title' | 'toast.error.copy-fail.desc' | 'context.pages.new-page' | 'vscode.file-open.desc' | 'vscode.file-open.open' | 'vscode.file-open.backup' | 'vscode.file-open.backup-saved' | 'vscode.file-open.backup-failed' | 'vscode.file-open.dont-show-again' | 'cursor-chat.type-to-chat' | 'app.loading' | 'handle.resize-top' | 'handle.resize-bottom' | 'handle.resize-left' | 'handle.resize-right' | 'handle.resize-top-left' | 'handle.resize-top-right' | 'handle.resize-bottom-left' | 'handle.resize-bottom-right' | 'handle.rotate.top_left_rotate' | 'handle.rotate.top_right_rotate' | 'handle.rotate.bottom_left_rotate' | 'handle.rotate.bottom_right_rotate' | 'handle.rotate.mobile_rotate' | 'handle.crop.top' | 'handle.crop.bottom' | 'handle.crop.left' | 'handle.crop.right' | 'handle.crop.top-left' | 'handle.crop.top-right' | 'handle.crop.bottom-left' | 'handle.crop.bottom-right' | 'ui.close' | 'ui.checked' | 'ui.unchecked' | 'comments.title' | 'comments.empty' | 'comments.empty-filtered' | 'comments.thread-title' | 'comments.resolved' | 'comments.filter' | 'comments.show-resolved' | 'comments.only-my-comments' | 'comments.only-unread' | 'comments.show-all-pages' | 'comments.more-options' | 'comments.hide' | 'comments.show' | 'comments.reply-placeholder' | 'comments.edit-placeholder' | 'comments.add-placeholder' | 'comments.save' | 'comments.edit' | 'comments.resolve' | 'comments.reopen' | 'comments.delete' | 'comments.edit-comment' | 'comments.delete-comment' | 'comments.dismiss' | 'comments.copy-link' | 'comments.link-copied' | 'comments.send' | 'comments.resolved-by' | 'comments.add-reaction' | 'comments.reacted-1' | 'comments.reacted-2' | 'comments.reacted-3' | 'comments.reacted-more' | 'comments.reacted-more-one' | 'comments.mention-you' | 'comments.mention-no-matches' | 'comments.preview-more' | 'comments.replies-one' | 'comments.replies' | 'comments.pin-label' | 'comments.pin-label-resolved' | 'comments.cluster-label' | 'comments.stack-label';

/** @public */
declare const RTL_LANGUAGES: Set<string>;
/** @public */
interface TLUiTranslation {
    readonly locale: string;
    readonly label: string;
    readonly messages: Record<TLUiTranslationKey, string>;
    readonly dir: "rtl" | "ltr";
}
/** @public */
declare function registerLocale(locale: string, translation: {
    label: string;
    dir?: "rtl" | "ltr";
    messages: Partial<Record<TLUiTranslationKey, string>>;
}): void;

/** @public */
interface TLUiTranslationProviderProps {
    children: react.ReactNode;
    locale: string;
    /**
     * A collection of overrides different locales.
     *
     * @example
     *
     * ```ts
     * <TranslationProvider overrides={{ en: { 'style-panel.styles': 'Properties' } }} />
     * ```
     */
    overrides?: Record<string, Record<string, string>>;
}
/** @public */
type TLUiTranslationContextType = TLUiTranslation;
/** @public */
declare function useCurrentTranslation(): TLUiTranslation;
/**
 * Like {@link useCurrentTranslation}, but returns `null` instead of throwing when used outside
 * of a `<TldrawUiTranslationProvider />` / `<TldrawUiContextProvider />`.
 *
 * @public
 */
declare function useMaybeCurrentTranslation(): TLUiTranslation | null;
/**
 * Provides a translation context to the editor. Wrap this around components that use
 * `useTranslation` (such as `TldrawSelectionForeground`) when you don't want to use the
 * full `TldrawUiContextProvider`. Must be rendered inside an `AssetUrlsProvider`.
 *
 * @public @react
 */
declare function TldrawUiTranslationProvider({ overrides, locale, children, }: TLUiTranslationProviderProps): react.JSX.Element;
/**
 * Returns a function to translate a translation key into a string based on the current translation.
 *
 * @example
 *
 * ```ts
 * const msg = useTranslation()
 * const label = msg('style-panel.styles')
 * ```
 *
 * @public
 */
declare function useTranslation(): (id?: Exclude<string, TLUiTranslationKey> | string) => string;
/**
 * Returns the current text direction ('ltr' or 'rtl') based on the current translation.
 *
 * @public
 */
declare function useDirection(): "rtl" | "ltr";

/** @public */
declare class BookmarkAssetUtil extends AssetUtil<TLBookmarkAsset> {
    static type: "bookmark";
    static props: {
        title: _draw_editor_validate.Validator<string>;
        description: _draw_editor_validate.Validator<string>;
        image: _draw_editor_validate.Validator<string>;
        favicon: _draw_editor_validate.Validator<string>;
        src: _draw_editor_validate.Validator<string | null>;
    };
    static migrations: _draw_editor_store.MigrationSequence;
    getDefaultProps(): TLBookmarkAsset['props'];
}

/** @public */
declare class ImageAssetUtil extends AssetUtil<TLImageAsset> {
    static type: "image";
    static props: {
        w: _draw_editor_validate.Validator<number>;
        h: _draw_editor_validate.Validator<number>;
        name: _draw_editor_validate.Validator<string>;
        isAnimated: _draw_editor_validate.Validator<boolean>;
        mimeType: _draw_editor_validate.Validator<string | null>;
        src: _draw_editor_validate.Validator<string | null>;
        fileSize: _draw_editor_validate.Validator<number | undefined>;
        pixelRatio: _draw_editor_validate.Validator<number | undefined>;
    };
    static migrations: _draw_editor_store.MigrationSequence;
    options: {
        maxDimension: number;
        supportedMimeTypes: readonly string[] | null;
    };
    getDefaultProps(): TLImageAsset['props'];
    getSupportedMimeTypes(): readonly string[];
    getAssetFromFile(file: File, assetId: TLAssetId): Promise<TLImageAsset | null>;
}

/** @public */
declare class VideoAssetUtil extends AssetUtil<TLVideoAsset> {
    static type: "video";
    static props: {
        w: _draw_editor_validate.Validator<number>;
        h: _draw_editor_validate.Validator<number>;
        name: _draw_editor_validate.Validator<string>;
        isAnimated: _draw_editor_validate.Validator<boolean>;
        mimeType: _draw_editor_validate.Validator<string | null>;
        src: _draw_editor_validate.Validator<string | null>;
        fileSize: _draw_editor_validate.Validator<number | undefined>;
    };
    static migrations: _draw_editor_store.MigrationSequence;
    options: {
        supportedMimeTypes: readonly string[] | null;
    };
    getDefaultProps(): TLVideoAsset['props'];
    getSupportedMimeTypes(): readonly string[];
    getAssetFromFile(file: File, assetId: TLAssetId): Promise<TLVideoAsset | null>;
}

/** @public */
interface TLArrowBindingHintOverlay extends TLOverlay {
    props: {
        arrowId: TLShapeId;
    };
}
/**
 * Overlay util for the dashed binding hint shown on bound arrows. Draws stubs
 * along the arrow's handle path, from each bound endpoint's snapped body
 * position to the user's intended (handle) position, with a precision marker
 * at the handle.
 *
 * @public
 */
declare class ArrowBindingHintOverlayUtil extends OverlayUtil<TLArrowBindingHintOverlay> {
    static type: string;
    options: {
        zIndex: number;
        strokeWidth: number;
        opacity: number;
        dashLengthRatio: number;
        dotRadius: number;
        crossSize: number;
        dashedMinZoom: number;
    };
    isActive(): boolean;
    getOverlays(): TLArrowBindingHintOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLArrowBindingHintOverlay[]): void;
    private drawEndpoint;
    /** Tangent direction at the handle, oriented toward the body. */
    private getMarkerAngle;
}

/**
 * @public
 */
declare class ArrowBindingUtil extends BindingUtil<TLArrowBinding> {
    static type: string;
    static props: _draw_editor_tlschema.RecordProps<TLArrowBinding>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    getDefaultProps(): Partial<TLArrowBindingProps>;
    onAfterCreate({ binding }: BindingOnCreateOptions<TLArrowBinding>): void;
    onAfterChange({ bindingAfter }: BindingOnChangeOptions<TLArrowBinding>): void;
    onAfterChangeFromShape({ shapeBefore, shapeAfter, reason, }: BindingOnShapeChangeOptions<TLArrowBinding>): void;
    onAfterChangeToShape({ binding, shapeBefore, shapeAfter, reason, }: BindingOnShapeChangeOptions<TLArrowBinding>): void;
    onBeforeIsolateFromShape({ binding, }: BindingOnShapeIsolateOptions<TLArrowBinding>): void;
}

/** @public */
interface TLArrowHintOverlay extends TLOverlay {
    props: {
        targetId: TLShapeId;
        handles: {
            top: {
                x: number;
                y: number;
                isEnabled: boolean;
            };
            bottom: {
                x: number;
                y: number;
                isEnabled: boolean;
            };
            left: {
                x: number;
                y: number;
                isEnabled: boolean;
            };
            right: {
                x: number;
                y: number;
                isEnabled: boolean;
            };
        };
        anchorX: number;
        anchorY: number;
        snap: string;
        isExact: boolean;
        isPrecise: boolean;
        arrowKind: string;
        showEdgeHints: boolean;
    };
}
/**
 * Overlay util for arrow target hints (target shape indicator + edge snap circles).
 *
 * @public
 */
declare class ArrowHintOverlayUtil extends OverlayUtil<TLArrowHintOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
        edgeRadius: number;
        edgePointRadius: number;
        handleRadius: number;
    };
    isActive(): boolean;
    getOverlays(): TLArrowHintOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLArrowHintOverlay[]): void;
    /** @internal */
    private _renderIndicatorPath;
}

/** @public */
interface TLBrushOverlay extends TLOverlay {
    props: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}
/** @public */
interface BrushOverlayUtilDisplayValues {
    fillColor: string;
    strokeColor: string;
    lineWidth: number;
}
/** @public */
interface BrushOverlayUtilOptions extends OverlayOptionsWithDisplayValues<TLBrushOverlay, BrushOverlayUtilDisplayValues> {
    zIndex: number;
}
/**
 * Overlay util for the selection brush rectangle.
 *
 * @public
 */
declare class BrushOverlayUtil extends OverlayUtil<TLBrushOverlay> {
    static type: string;
    options: BrushOverlayUtilOptions;
    isActive(): boolean;
    getOverlays(): TLBrushOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLBrushOverlay[]): void;
    renderMinimap(ctx: CanvasRenderingContext2D, overlays: TLBrushOverlay[], zoom: number): void;
}

/** @public */
interface TLZoomBrushOverlay extends TLOverlay {
    props: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}
/**
 * Overlay util for the zoom brush rectangle.
 *
 * @public
 */
declare class ZoomBrushOverlayUtil extends OverlayUtil<TLZoomBrushOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
    };
    isActive(): boolean;
    getOverlays(): TLZoomBrushOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLZoomBrushOverlay[]): void;
    renderMinimap(ctx: CanvasRenderingContext2D, overlays: TLZoomBrushOverlay[], zoom: number): void;
}

/** @public */
interface TLScribbleOverlay extends TLOverlay {
    props: {
        scribble: TLScribble;
    };
}
/**
 * Overlay util for scribble strokes (eraser, lasso selection, etc.).
 *
 * @public
 */
declare class ScribbleOverlayUtil extends OverlayUtil<TLScribbleOverlay> {
    static type: string;
    options: {
        zIndex: number;
        streamline: number;
        cacheSize: number;
    };
    private _scribblePathCache;
    isActive(): boolean;
    getOverlays(): TLScribbleOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLScribbleOverlay[]): void;
}

/** @public */
interface TLCollaboratorHintOverlay extends TLOverlay {
    props: {
        /** Clamped point on viewport edge, in page coordinates */
        x: number;
        y: number;
        /** Rotation angle pointing toward the collaborator's actual cursor */
        rotation: number;
        color: string;
    };
}
/**
 * Overlay util for off-screen collaborator cursor hints.
 * Shows a small directional arrow at the viewport edge pointing toward the collaborator.
 *
 * @public
 */
declare class CollaboratorHintOverlayUtil extends OverlayUtil<TLCollaboratorHintOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
        viewportPadding: number;
    };
    isActive(): boolean;
    getOverlays(): TLCollaboratorHintOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorHintOverlay[]): void;
}

/**
 * @public
 * @deprecated Collaborator cursors are rendered as DOM elements rather than drawn to the overlay
 * canvas. Use `TLCursorProps`, the props of the `CollaboratorCursor` editor component.
 */
interface TLCollaboratorCursorOverlay extends TLOverlay {
    props: {
        x: number;
        y: number;
        color: string;
        name: string | null;
        chatMessage: string;
    };
}
/**
 * Overlay util for collaborator cursors (arrow + name tag + chat message).
 *
 * @public
 * @deprecated Collaborator cursors are no longer drawn to the overlay canvas, so this util is no
 * longer part of `defaultOverlayUtils`. They render as DOM elements instead, customizable through
 * the `CollaboratorCursor` editor component. To keep drawing cursors to the canvas, pass this util
 * (or a subclass of it) to `overlayUtils` and set `components={{ CollaboratorCursor: null }}` so the
 * DOM layer doesn't draw them a second time.
 */
declare class CollaboratorCursorOverlayUtil extends OverlayUtil<TLCollaboratorCursorOverlay> {
    static type: string;
    options: {
        zIndex: number;
        fontSize: number;
        nameMaxWidth: number;
        chatMaxWidth: number;
    };
    private _truncateCache;
    isActive(): boolean;
    getOverlays(): TLCollaboratorCursorOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorCursorOverlay[]): void;
    /** Name tag (no chat) - colored background with white text */
    private _drawNameTag;
    /** Name title (when chat is present) - text with shadow, no background */
    private _drawNameTitle;
    /** Chat bubble - colored background with white text */
    private _drawChatBubble;
    renderMinimap(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorCursorOverlay[], zoom: number): void;
    private _truncateText;
    private _setTruncatedTextCache;
}

/** @public */
interface TLCollaboratorBrushOverlay extends TLOverlay {
    props: {
        x: number;
        y: number;
        w: number;
        h: number;
        color: string;
    };
}
/**
 * Overlay util for collaborator selection brushes.
 *
 * @public
 */
declare class CollaboratorBrushOverlayUtil extends OverlayUtil<TLCollaboratorBrushOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
    };
    isActive(): boolean;
    getOverlays(): TLCollaboratorBrushOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorBrushOverlay[]): void;
    renderMinimap(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorBrushOverlay[]): void;
}

/** @public */
interface TLCollaboratorScribbleOverlay extends TLOverlay {
    props: {
        scribble: TLScribble;
        color: string;
    };
}
/**
 * Overlay util for collaborator scribble strokes (eraser, lasso, etc.).
 *
 * @public
 */
declare class CollaboratorScribbleOverlayUtil extends OverlayUtil<TLCollaboratorScribbleOverlay> {
    static type: string;
    options: {
        zIndex: number;
        streamline: number;
        cacheSize: number;
    };
    private _collabScribblePathCache;
    isActive(): boolean;
    getOverlays(): TLCollaboratorScribbleOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorScribbleOverlay[]): void;
}

/** @public */
interface TLCollaboratorShapeIndicatorOverlay extends TLOverlay {
    props: {
        indicators: Array<{
            color: string;
            shapeIds: TLShapeId[];
        }>;
    };
}
/**
 * Overlay util for remote collaborators' shape selection indicators.
 *
 * Renders a per-peer outline around each shape another user has selected,
 * using the peer's color. Drawn under the local `ShapeIndicatorOverlayUtil`
 * (lower z-index) so the local user's selection always appears on top.
 *
 * Non-interactive: contributes no hit-test geometry.
 *
 * @public
 */
declare class CollaboratorShapeIndicatorOverlayUtil extends OverlayUtil<TLCollaboratorShapeIndicatorOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
        alpha: number;
    };
    isActive(): boolean;
    getOverlays(): TLCollaboratorShapeIndicatorOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLCollaboratorShapeIndicatorOverlay[]): void;
}

/** @public */
interface TLShapeHandleOverlay extends TLOverlay {
    props: {
        shapeId: TLShapeId;
        handle: TLHandle;
    };
}
/**
 * Overlay util for shape handles (arrow endpoints, line vertices, etc.).
 *
 * @public
 */
declare class ShapeHandleOverlayUtil extends OverlayUtil<TLShapeHandleOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
    };
    isActive(): boolean;
    getOverlays(): TLShapeHandleOverlay[];
    getGeometry(overlay: TLShapeHandleOverlay): Geometry2d | null;
    getCursor(_overlay: TLShapeHandleOverlay): TLCursorType | undefined;
    render(ctx: CanvasRenderingContext2D, overlays: TLShapeHandleOverlay[]): void;
}

/** @public */
interface TLShapeIndicatorOverlay extends TLOverlay {
    props: {
        idsToDisplay: TLShapeId$1[];
        hintingShapeIds: TLShapeId$1[];
    };
}
/**
 * Overlay util for shape indicators — the selection / hover / hint outlines drawn
 * under the selection foreground. Paints local indicators in the theme's
 * selection color.
 *
 * Remote collaborator selection indicators are drawn by a separate overlay util
 * (e.g. `CollaboratorShapeIndicatorOverlayUtil` from `tldraw`) that runs at a
 * lower z-index so peer selections appear under the local indicators.
 *
 * Non-interactive: contributes no hit-test geometry.
 *
 * @public
 */
declare class ShapeIndicatorOverlayUtil extends OverlayUtil<TLShapeIndicatorOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
        hintedLineWidth: number;
    };
    private _instanceFlags$;
    isActive(): boolean;
    getOverlays(): TLShapeIndicatorOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLShapeIndicatorOverlay[]): void;
}

/** @public */
interface TLSelectionForegroundOverlay extends TLOverlay {
    props: {
        overlayType: 'resize_handle' | 'rotate_handle' | 'mobile_rotate';
        handle: TLSelectionHandle | RotateCorner;
    };
}
/**
 * Overlay util for selection foreground handles (resize corners/edges, rotate corners, mobile rotate).
 * Each interactive element of the selection foreground becomes its own overlay instance.
 *
 * @public
 */
declare class SelectionForegroundOverlayUtil extends OverlayUtil<TLSelectionForegroundOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
    };
    isActive(): boolean;
    getOverlays(): TLSelectionForegroundOverlay[];
    getGeometry(overlay: TLSelectionForegroundOverlay): Geometry2d | null;
    render(ctx: CanvasRenderingContext2D, _overlays: TLSelectionForegroundOverlay[]): void;
    getCursor(overlay: TLSelectionForegroundOverlay): TLCursorType | undefined;
    private _collectResizeCornerOverlays;
    private _collectResizeEdgeOverlays;
    private _collectRotateOverlays;
    private _getResizeHandleGeometry;
    private _getRotateHandleGeometry;
    private _getMobileRotateGeometry;
    private _renderSelectionBox;
    private _renderResizeCorners;
    private _renderCropHandles;
    private _renderMobileRotateHandle;
    private _renderTextResizeHandles;
    /**
     * Single source of truth for the derived state the selection foreground needs.
     * Called from `getOverlays()`, `getGeometry()`, and `render()` so their visibility
     * predicates can't drift. Returns `null` when no selection UI should appear at all
     * (nothing selected, or the only selected shape is hidden).
     */
    private _computeSelectionState;
    private _getMobileRotateCenter;
    private _getThemeColors;
    private _makeOverlay;
    private _getEdgeLocalRect;
    private _getRotateHandleLocalCenter;
    private _getCornerLocalPoint;
    private _localRectToPoints;
}

/** @public */
interface TLSnapIndicatorOverlay extends TLOverlay {
    props: {
        line: SnapIndicator;
    };
}
/**
 * Overlay util for snap alignment indicators (point snap lines and gap indicators).
 *
 * @public
 */
declare class SnapIndicatorOverlayUtil extends OverlayUtil<TLSnapIndicatorOverlay> {
    static type: string;
    options: {
        zIndex: number;
        lineWidth: number;
    };
    isActive(): boolean;
    getOverlays(): TLSnapIndicatorOverlay[];
    render(ctx: CanvasRenderingContext2D, overlays: TLSnapIndicatorOverlay[]): void;
    private _renderPoints;
    private _renderGaps;
}

/** @public */
declare const defaultAssetUtils: readonly [typeof ImageAssetUtil, typeof VideoAssetUtil, typeof BookmarkAssetUtil];

/** @public */
declare const defaultBindingUtils: readonly [typeof ArrowBindingUtil];

/** @public */
declare const defaultOverlayUtils: readonly [typeof ArrowBindingHintOverlayUtil, typeof ArrowHintOverlayUtil, typeof BrushOverlayUtil, typeof CollaboratorBrushOverlayUtil, typeof CollaboratorHintOverlayUtil, typeof CollaboratorScribbleOverlayUtil, typeof CollaboratorShapeIndicatorOverlayUtil, typeof ScribbleOverlayUtil, typeof SelectionForegroundOverlayUtil, typeof ShapeHandleOverlayUtil, typeof ShapeIndicatorOverlayUtil, typeof SnapIndicatorOverlayUtil, typeof ZoomBrushOverlayUtil];

/** @public */
declare const DEFAULT_EMBED_DEFINITIONS: readonly [{
    readonly type: "tldraw";
    readonly title: "tldraw";
    readonly hostnames: readonly ["beta.tldraw.com", "tldraw.com", "localhost:3000"];
    readonly minWidth: 300;
    readonly minHeight: 300;
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly overridePermissions: {
        readonly 'allow-top-navigation': true;
    };
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: false;
}, {
    readonly type: "figma";
    readonly title: "Figma";
    readonly hostnames: readonly ["figma.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "canva";
    readonly title: "Canva";
    readonly hostnames: readonly ["canva.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "google_maps";
    readonly title: "Google Maps";
    readonly hostnames: readonly ["google.*"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly overridePermissions: {
        readonly 'allow-presentation': true;
    };
    readonly toEmbedUrl: (url: string, config?: GoogleMapsEmbedConfig) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "val_town";
    readonly title: "Val Town";
    readonly hostnames: readonly ["val.town"];
    readonly minWidth: 260;
    readonly minHeight: 100;
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "codesandbox";
    readonly title: "CodeSandbox";
    readonly hostnames: readonly ["codesandbox.io"];
    readonly minWidth: 300;
    readonly minHeight: 300;
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "codepen";
    readonly title: "Codepen";
    readonly hostnames: readonly ["codepen.io"];
    readonly minWidth: 300;
    readonly minHeight: 300;
    readonly width: 520;
    readonly height: 400;
    readonly doesResize: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
    readonly embedOnPaste: true;
}, {
    readonly type: "scratch";
    readonly title: "Scratch";
    readonly hostnames: readonly ["scratch.mit.edu"];
    readonly width: 520;
    readonly height: 400;
    readonly doesResize: false;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "youtube";
    readonly title: "YouTube";
    readonly hostnames: readonly ["*.youtube.com", "youtube.com", "youtu.be"];
    readonly width: 800;
    readonly height: 450;
    readonly doesResize: true;
    readonly overridePermissions: {
        readonly 'allow-presentation': true;
        readonly 'allow-popups-to-escape-sandbox': true;
    };
    readonly isAspectRatioLocked: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "google_calendar";
    readonly title: "Google Calendar";
    readonly hostnames: readonly ["calendar.google.*"];
    readonly width: 720;
    readonly height: 500;
    readonly minWidth: 460;
    readonly minHeight: 360;
    readonly doesResize: true;
    readonly instructionLink: "https://support.google.com/calendar/answer/41207?hl=en";
    readonly overridePermissions: {
        readonly 'allow-popups-to-escape-sandbox': true;
    };
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "google_slides";
    readonly title: "Google Slides";
    readonly hostnames: readonly ["docs.google.*"];
    readonly width: 720;
    readonly height: 500;
    readonly minWidth: 460;
    readonly minHeight: 360;
    readonly doesResize: true;
    readonly overridePermissions: {
        readonly 'allow-popups-to-escape-sandbox': true;
    };
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "github_gist";
    readonly title: "GitHub Gist";
    readonly hostnames: readonly ["gist.github.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "replit";
    readonly title: "Replit";
    readonly hostnames: readonly ["replit.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "felt";
    readonly title: "Felt";
    readonly hostnames: readonly ["felt.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "spotify";
    readonly title: "Spotify";
    readonly hostnames: readonly ["open.spotify.com"];
    readonly width: 720;
    readonly height: 500;
    readonly minHeight: 500;
    readonly overrideOutlineRadius: 12;
    readonly doesResize: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "vimeo";
    readonly title: "Vimeo";
    readonly hostnames: readonly ["vimeo.com", "player.vimeo.com"];
    readonly width: 640;
    readonly height: 360;
    readonly doesResize: true;
    readonly isAspectRatioLocked: true;
    readonly embedOnPaste: true;
    readonly sizeToContentAspectRatio: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "observable";
    readonly title: "Observable";
    readonly hostnames: readonly ["observablehq.com"];
    readonly width: 720;
    readonly height: 500;
    readonly doesResize: true;
    readonly isAspectRatioLocked: false;
    readonly backgroundColor: "#fff";
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}, {
    readonly type: "desmos";
    readonly title: "Desmos";
    readonly hostnames: readonly ["desmos.com"];
    readonly width: 700;
    readonly height: 450;
    readonly doesResize: true;
    readonly embedOnPaste: true;
    readonly toEmbedUrl: (url: string) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}];
/**
 * Permissions with note inline from
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#attr-sandbox
 *
 * @public
 */
declare const embedShapePermissionDefaults: {
    readonly 'allow-downloads-without-user-activation': false;
    readonly 'allow-downloads': false;
    readonly 'allow-modals': false;
    readonly 'allow-orientation-lock': false;
    readonly 'allow-pointer-lock': false;
    readonly 'allow-popups': true;
    readonly 'allow-popups-to-escape-sandbox': false;
    readonly 'allow-presentation': false;
    readonly 'allow-storage-access-by-user-activation': false;
    readonly 'allow-top-navigation': false;
    readonly 'allow-top-navigation-by-user-activation': false;
    readonly 'allow-scripts': true;
    readonly 'allow-same-origin': true;
    readonly 'allow-forms': true;
};
/** @public */
type TLEmbedShapePermissions = {
    [K in keyof typeof embedShapePermissionDefaults]?: boolean;
};
/**
 * Overrides for unknown/arbitrary embeds that aren't in the curated embed definitions list.
 * These restrict the most dangerous sandbox permissions to mitigate:
 * - Same-origin sandbox escape (allow-scripts + allow-same-origin lets the iframe remove its own sandbox)
 * - Phishing via embedded forms
 * - Popup-based social engineering
 *
 * @public
 */
declare const unknownEmbedShapePermissionOverrides: TLEmbedShapePermissions;
/**
 * Configuration for the default Google Maps embed. Provide an `apiKey` through
 * {@link EmbedShapeUtil}'s `embedConfig` option to render Google Maps embeds.
 *
 * @public
 */
interface GoogleMapsEmbedConfig {
    readonly apiKey?: string;
}
/**
 * Per-embed configuration for the default embed definitions, keyed by embed type.
 * Passed to an embed definition's `toEmbedUrl` when building its embed URL.
 *
 * @public
 */
interface DefaultEmbedConfig {
    readonly google_maps?: GoogleMapsEmbedConfig;
}
/** @public */
interface EmbedDefinition<Config = never> {
    readonly type: string;
    readonly title: string;
    readonly hostnames: readonly string[];
    readonly minWidth?: number;
    readonly minHeight?: number;
    readonly width: number;
    readonly height: number;
    readonly doesResize: boolean;
    readonly isAspectRatioLocked?: boolean;
    readonly overridePermissions?: TLEmbedShapePermissions;
    readonly instructionLink?: string;
    readonly backgroundColor?: string;
    readonly embedOnPaste?: boolean;
    readonly canEditWhileLocked?: boolean;
    readonly overrideOutlineRadius?: number;
    /**
     * When true, the embed shape corrects its size after creation to match the real aspect ratio of
     * its content, so fixed-aspect media (like video) isn't letterboxed inside the default box. The
     * dimensions are resolved from the URL's OpenGraph metadata via the editor's url asset handler
     * (the same "unfurl" path used for bookmarks), so it degrades gracefully when no metadata is
     * available.
     */
    readonly sizeToContentAspectRatio?: boolean;
    readonly toEmbedUrl: (url: string, config?: Config) => string | undefined;
    readonly fromEmbedUrl: (url: string) => string | undefined;
}
/** @public */
interface CustomEmbedDefinition<Config = never> extends EmbedDefinition<Config> {
    readonly icon: string;
}
/** @public */
type TLEmbedDefinition = EmbedDefinition<any> | CustomEmbedDefinition<any>;
/** @public */
type DefaultEmbedDefinitionType = (typeof DEFAULT_EMBED_DEFINITIONS)[number]['type'];

/** @public */
type AlertSeverity = 'success' | 'info' | 'warning' | 'error';
/** @public */
interface TLUiToast {
    id: string;
    icon?: TLUiIconType;
    iconLabel?: string;
    severity?: AlertSeverity;
    title?: string;
    description?: string;
    actions?: TLUiToastAction[];
    keepOpen?: boolean;
    closeLabel?: string;
}
/** @public */
interface TLUiToastAction {
    type: 'primary' | 'danger' | 'normal';
    label: string;
    onClick(): void;
}
/** @public */
interface TLUiToastsContextType {
    addToast(toast: Omit<TLUiToast, 'id'> & {
        id?: string;
    }): string;
    removeToast(id: TLUiToast['id']): string;
    clearToasts(): void;
    toasts: Atom<TLUiToast[]>;
}
/** @public */
interface TLUiToastsProviderProps {
    overrides?(editor: Editor): TLUiToastsContextType;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiToastsProvider({ children }: TLUiToastsProviderProps): react.JSX.Element;
/** @public */
declare function useToasts(): TLUiToastsContextType;

/**
 * 5000px
 * @public
 */
declare const DEFAULT_MAX_IMAGE_DIMENSION = 5000;
/**
 * 10mb
 * @public
 */
declare const DEFAULT_MAX_ASSET_SIZE: number;
/** @public */
interface TLExternalContentProps {
    /**
     * The maximum dimension (width or height) of an image. Images larger than this will be rescaled
     * to fit. Defaults to infinity.
     */
    maxImageDimension?: number;
    /**
     * The maximum size (in bytes) of an asset. Assets larger than this will be rejected. Defaults
     * to 10mb (10 * 1024 * 1024).
     */
    maxAssetSize?: number;
    /**
     * The mime types of images that are allowed to be handled. When passed to
     * the `Tldraw` component, this also reconfigures the default `ImageAssetUtil`
     * to only accept files matching these types. If you only want to accept a
     * subset of image types and want to additionally block videos, pass
     * `acceptedVideoMimeTypes={[]}`. A file is accepted if its MIME type is in
     * this list, in `acceptedVideoMimeTypes`, or if any registered asset util
     * accepts it.
     */
    acceptedImageMimeTypes?: readonly string[];
    /**
     * The mime types of videos that are allowed to be handled. When passed to
     * the `Tldraw` component, this also reconfigures the default `VideoAssetUtil`
     * to only accept files matching these types. A file is accepted if its MIME
     * type is in this list, in `acceptedImageMimeTypes`, or if any registered
     * asset util accepts it.
     */
    acceptedVideoMimeTypes?: readonly string[];
}
/** @public */
interface TLDefaultExternalContentHandlerOpts extends TLExternalContentProps {
    toasts: TLUiToastsContextType;
    msg: ReturnType<typeof useTranslation>;
}
/** @public */
declare function registerDefaultExternalContentHandlers(editor: Editor, options: TLDefaultExternalContentHandlerOpts): void;
/** @public */
declare function defaultHandleExternalFileAsset(editor: Editor, { file, assetId }: TLFileExternalAsset, options: TLDefaultExternalContentHandlerOpts): Promise<TLAsset<"image" | "video" | "bookmark">>;
/** @public */
declare function defaultHandleExternalFileReplaceContent(editor: Editor, { file, shapeId }: TLFileReplaceExternalContent, options: TLDefaultExternalContentHandlerOpts): Promise<TLAsset | undefined>;
/** @public */
declare function defaultHandleExternalUrlAsset(editor: Editor, { url }: TLUrlExternalAsset, { toasts, msg }: TLDefaultExternalContentHandlerOpts): Promise<TLBookmarkAsset>;
/** @public */
declare function defaultHandleExternalSvgTextContent(editor: Editor, { point, text }: {
    point?: VecLike;
    text: string;
}): Promise<void>;
/** @public */
declare function defaultHandleExternalEmbedContent<T>(editor: Editor, { point, url, embed }: {
    point?: VecLike;
    url: string;
    embed: T;
}): void;
/** @public */
declare function defaultHandleExternalFileContent(editor: Editor, { point, files }: {
    point?: VecLike;
    files: File[];
}, options: TLDefaultExternalContentHandlerOpts): Promise<void>;
/** @public */
declare function defaultHandleExternalTextContent(editor: Editor, { point, text, html }: {
    point?: VecLike;
    text: string;
    html?: string;
}): Promise<void>;
/** @public */
declare function defaultHandleExternalUrlContent(editor: Editor, { point, url, shapeId }: {
    point?: VecLike;
    url: string;
    shapeId?: TLShapeId;
}, { toasts, msg }: TLDefaultExternalContentHandlerOpts): Promise<void>;
/** @public */
declare function defaultHandleExternalTldrawContent(editor: Editor, { point, content }: {
    point?: VecLike;
    content: TLContent;
}): Promise<void>;
/** @public */
declare function defaultHandleExternalExcalidrawContent(editor: Editor, { point, content }: {
    point?: VecLike;
    content: any;
}): Promise<void>;
/**
 * A helper function for an external content handler. It creates bookmarks,
 * images or video shapes corresponding to the type of assets provided.
 *
 * @param editor - The editor instance
 *
 * @param assets - An array of asset Ids
 *
 * @param position - the position at which to create the shapes
 *
 * @public
 */
declare function createShapesForAssets(editor: Editor, assets: TLAsset[], position: VecLike): Promise<TLShapeId[]>;
/**
 * Repositions selected shapes do that the center of the group is
 * at the provided position
 *
 * @param editor - The editor instance
 *
 * @param position - the point to center the shapes around
 *
 * @public
 */
declare function centerSelectionAroundPoint(editor: Editor, position: VecLike): void;
/** @public */
declare function createEmptyBookmarkShape(editor: Editor, url: string, position: VecLike): TLBookmarkShape;
/**
 * Checks if a file is allowed to be uploaded. If it is not, it will show a toast explaining why to the user.
 *
 * @param editor - The editor instance
 * @param file - The file to check
 * @param options - The options for the external content handler
 * @returns True if the file is allowed, false otherwise
 * @public
 */
declare function notifyIfFileNotAllowed(editor: Editor, file: File, options: TLDefaultExternalContentHandlerOpts): boolean;
/** @public */
declare function getAssetInfo(editor: Editor, file: File, assetId?: TLAssetId): Promise<TLAsset | null>;

/** @public */
declare class ArrowShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}

/** @public */
declare class DrawShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static useCoalescedEvents: boolean;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
    onExit(): void;
}

/** @public */
declare class FrameShapeTool extends BaseBoxShapeTool {
    static id: string;
    static initial: string;
    shapeType: "frame";
    onCreate(shape: TLShape | null): void;
}

/** @public */
declare class GeoShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}

/** @public */
declare class HighlightShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static useCoalescedEvents: boolean;
    static children(): TLStateNodeConstructor[];
    static isLockable: boolean;
    shapeType: string;
    onExit(): void;
}

/** @public */
declare class LineShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}

/** @public */
declare class NoteShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}

/** @public */
declare class TextShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}

/** @public */
declare const defaultShapeTools: readonly [typeof TextShapeTool, typeof DrawShapeTool, typeof GeoShapeTool, typeof NoteShapeTool, typeof LineShapeTool, typeof FrameShapeTool, typeof ArrowShapeTool, typeof HighlightShapeTool];

/** @public */
interface ShapeOptionsWithDisplayValues<Shape extends TLShape, DisplayValues extends object> {
    getDefaultDisplayValues(editor: Editor, shape: Shape, theme: TLTheme, colorMode: 'light' | 'dark'): DisplayValues;
    getCustomDisplayValues(editor: Editor, shape: Shape, theme: TLTheme, colorMode: 'light' | 'dark'): Partial<DisplayValues>;
}
/**
 * Get the resolved display values for a shape, merging the base values with any overrides.
 *
 * @public
 */
declare function getDisplayValues<Shape extends TLShape, DisplayValues extends object>(util: {
    editor: Editor;
    options: ShapeOptionsWithDisplayValues<Shape, DisplayValues>;
}, shape: Shape, colorMode?: 'light' | 'dark'): DisplayValues;

/**
 * The side of a box that an elbow arrow could enter/exit from.
 * @public
 */
type ElbowArrowSide = 'top' | 'right' | 'bottom' | 'left';
/**
 * The reason a particular side of a shape was chosen for an elbow arrow to enter / exit. Used only
 * for debugging information.
 *
 * - `manual`: The side was chosen because the user indicated this was the desired side
 * - `auto`: The side was chosen automatically based on heuristics for nice-looking arrows
 * - `fallback`: We couldn't draw a route to the edge the user indicated, so fell back to our
 *   heuristics
 *
 * @internal
 */
type ElbowArrowSideReason = 'manual' | 'auto' | 'fallback';
/**
 * A route for an elbow arrow.
 *
 * @public
 */
interface ElbowArrowRoute {
    /**
     * The name of the route - this is used only for debugging.
     * @internal
     */
    name: string;
    /** The vertices of the route. Draw a line through them to see the route. */
    points: Vec[];
    /** The total distance of the route, in arrow-space pixels. */
    distance: number;
    /**
     * Why did we pick edge A?
     * @internal
     */
    aEdgePicking: ElbowArrowSideReason;
    /**
     * Why did we pick edge B?
     * @internal
     */
    bEdgePicking: ElbowArrowSideReason;
    /**
     * Some points on the line are there for more informative than display reasons - e.g. where the
     * midpoint handle is. If we draw these in our "draw" style, the line will look weird. We still
     * need them for some of the calculations we do, but we want to skip them specifically when
     * rendering the arrow.
     */
    skipPointsWhenDrawing: Set<Vec>;
    /**
     * The midpoint handle of the route, if any.
     */
    midpointHandle: ElbowArrowMidpointHandle | null;
}
/**
 * Part of an {@link ElbowArrowRoute} that describes a handle for dragging the midpoint line, a line
 * roughly halfway between the two shapes.
 * @public
 */
interface ElbowArrowMidpointHandle {
    axis: 'x' | 'y';
    /** The start point of the segment in the route that the handle is on. */
    segmentStart: VecLike;
    /** The end point of the segment in the route that the handle is on. */
    segmentEnd: VecLike;
    /** The position of the handle, in arrow-space. */
    point: VecLike;
}
/**
 * Extracted from {@link ArrowShapeOptions}. Options for one specific arrow.
 * @public
 */
interface ElbowArrowOptions {
    expandElbowLegLength: number;
    minElbowLegLength: number;
    elbowMidpoint: number;
}
/** @public */
interface ElbowArrowBoxes {
    /** The starting bounding box */
    A: Box;
    /** The ending bounding box */
    B: Box;
    /** The common bounding box of A and B */
    common: Box;
}
/** @public */
interface ElbowArrowRange {
    min: number;
    max: number;
}
/**
 * An edge on a box.
 * @public
 */
interface ElbowArrowEdge {
    /**
     * The co-ordinate of the edge. An x-coordinate if left/right, a y-coordinate if top/bottom.
     */
    value: number;
    /**
     * The co-ordinate of the edge, expanded by {@link ArrowShapeOptions.expandElbowLegLength}. May
     * be null if the target is a point.
     */
    expanded: number | null;
    /**
     * The usable range of the edge along its cross-axis. Y-coordinates if left/right, x-coordinated
     * if top/bottom.
     */
    cross: ElbowArrowRange;
    /**
     * The point of the target along the edge, constrained to within {@link ElbowArrowEdge.cross}.
     */
    crossTarget: number;
    /**
     * Whether the cross-axis range is shrunk from the original range to make space for the other shape.
     */
    isPartial: boolean;
}
/**
 * The usable range of the edges of a box. Each edge might be null if the edge is not usable for
 * entry/exit.
 * @public
 */
interface ElbowArrowBoxEdges {
    top: ElbowArrowEdge | null;
    right: ElbowArrowEdge | null;
    bottom: ElbowArrowEdge | null;
    left: ElbowArrowEdge | null;
}
/**
 * @public
 */
interface ElbowArrowBox {
    /** The original bounding box */
    original: Box;
    /**
     * The bounding box, expanded by {@link ArrowShapeOptions.expandElbowLegLength}.
     */
    expanded: Box;
}
/**
 * @public
 */
interface ElbowArrowTargetBox extends ElbowArrowBox {
    /** What specific point in the box are we aiming for? */
    target: Vec;
    /**
     * If true, the arrow should end at `target`. If false, the arrow should end at the edge of the
     * shape, pointing at `target`.
     */
    isExact: boolean;
    /**
     * How far away from this box should the arrow terminate to leave space for the arrowhead?
     */
    arrowheadOffset: number;
    /**
     * The minimum length of the segment of the arrow that actually reaches the target - and has the
     * arrowhead on it.
     */
    minEndSegmentLength: number;
    /**
     * The usable edges of the box.
     */
    edges: ElbowArrowBoxEdges;
    /**
     * The geometry of the bound shape, in arrow space.
     */
    geometry: Geometry2d | null;
    /**
     * Are we treating this target as a single point in space rather than a bounding box?
     */
    isPoint: boolean;
}
/** @public */
interface ElbowArrowInfoWithoutRoute {
    /**
     * The options used for this elbow arrow
     */
    options: ElbowArrowOptions;
    /**
     * If false, A is the start shape and B is the end shape. If true, A is the end shape and B is
     * the start shape.
     */
    swapOrder: boolean;
    /**
     * One of the two shapes we're drawing an arrow between. Could be either the start or end
     * depending on `swapOrder`.
     */
    A: ElbowArrowTargetBox;
    /**
     * The other shape we're drawing an arrow between. Could be either the start or end
     * depending on `swapOrder`.
     */
    B: ElbowArrowTargetBox;
    /**
     * The common bounding box of A and B.
     */
    common: ElbowArrowBox;
    /**
     * The gap between the right edge of A and the left edge of B.
     */
    gapX: number;
    /**
     * The gap between the bottom edge of A and the top edge of B.
     */
    gapY: number;
    /**
     * The X coordinate of the middle line between the two boxes. If the boxes are too close or
     * overlap, this may be null.
     */
    midX: number | null;
    /**
     * The Y coordinate of the middle line between the two boxes. If the boxes are too close or
     * overlap, this may be null.
     */
    midY: number | null;
}
/** @public */
interface ElbowArrowInfo extends ElbowArrowInfoWithoutRoute {
    /**
     * The route of the arrow.
     */
    route: ElbowArrowRoute | null;
    midXRange: {
        lo: number;
        hi: number;
    } | null;
    midYRange: {
        lo: number;
        hi: number;
    } | null;
}

/** @public */
interface TLArrowBindings {
    start: TLArrowBinding | undefined;
    end: TLArrowBinding | undefined;
}
/** @public */
declare function getArrowBindings(editor: Editor, shape: TLArrowShape): TLArrowBindings;
/** @public */
declare function getArrowTerminalsInArrowSpace(editor: Editor, shape: TLArrowShape, bindings: TLArrowBindings): {
    start: Vec;
    end: Vec;
};

/** @public */
interface ArrowShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
    fillColor: string;
    patternFillFallbackColor: string;
    labelColor: string;
    labelFontFamily: string;
    labelFontSize: number;
    labelLineHeight: number;
    labelPadding: number;
    labelBorderRadius: number;
}
/**
 * Options for the arrow shape.
 *
 * @example
 * ```tsx
 * const shapeUtils = [
 *   ArrowShapeUtil.configure({ arcArrowCenterSnapDistance: 0 }),
 * ]
 *
 * function MyApp() {
 *   return <Tldraw shapeUtils={shapeUtils} />
 * }
 * ```
 *
 * @public
 */
interface ArrowShapeOptions extends ShapeOptionsWithDisplayValues<TLArrowShape, ArrowShapeUtilDisplayValues> {
    /**
     * How far should elbow arrows expand from the shapes they're targeting?
     */
    readonly expandElbowLegLength: Record<TLDefaultSizeStyle, number>;
    /**
     * The minimum length of an elbow arrow's leg.
     */
    readonly minElbowLegLength: Record<TLDefaultSizeStyle, number>;
    /**
     * The minimum distance, in screen pixels, between two handles on an elbow arrow. If two handles
     * would be closer than this distance, they're both hidden.
     */
    readonly minElbowHandleDistance: number;
    /**
     * The distance, in screen pixels, at which we snap to the center of a target shape when drawing
     * an arc arrow. Set to 0 to disable.
     */
    readonly arcArrowCenterSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap to the center of a target shape when drawing
     * an elbow arrow. Set to 0 to disable.
     */
    readonly elbowArrowCenterSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap to the edge of a target shape when drawing
     * an elbow arrow. Set to 0 to disable.
     */
    readonly elbowArrowEdgeSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap to one of the 4 directional points (top,
     * right, bottom, left) of a target shape when drawing an elbow arrow. Set to 0 to disable.
     */
    readonly elbowArrowPointSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap to the axis passing through the center of a
     * shape when drawing an elbow arrow. Set to 0 to disable.
     */
    readonly elbowArrowAxisSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap an arrow label to center of the arrow when
     * dragging it. Set to 0 to disable.
     */
    readonly labelCenterSnapDistance: number;
    /**
     * The distance, in screen pixels, at which we snap an elbow arrow midpoint handle to the
     * midpoint between two shapes. Set to 0 to disable.
     */
    readonly elbowMidpointSnapDistance: number;
    /**
     * The minimum length, in screen pixels, of an elbow arrows midpoint segment before we show the
     * handle for dragging that segment.
     */
    readonly elbowMinSegmentLengthToShowMidpointHandle: number;
    /**
     * When hovering over a shape using the arrow tool, how long should we wait before we assume the
     * user is targeting precisely instead of imprecisely.
     */
    readonly hoverPreciseTimeout: number;
    /**
     * When pointing at a shape using the arrow tool or dragging an arrow terminal handle, how long
     * should we wait before we assume the user is targeting precisely instead of imprecisely.
     */
    readonly pointingPreciseTimeout: number;
    /**
     * When creating an arrow, should it stop exactly at the pointer, or should
     * it stop at the edge of the target shape.
     */
    shouldBeExact(editor: Editor, isPrecise: boolean): boolean;
    /**
     * When creating an arrow, should it bind to the target shape.
     */
    shouldIgnoreTargets(editor: Editor): boolean;
    /** Whether to show the outline of the arrow shape's label (using the same color as the canvas). This helps with overlapping shapes. It does not show up on Safari, where text outline is a performance issues. */
    readonly showTextOutline: boolean;
}
/** @public */
interface TLArrowPoint {
    handle: VecLike;
    point: VecLike;
    arrowhead: TLArrowShapeArrowheadStyle;
}
/** @public */
interface TLArcInfo {
    center: VecLike;
    radius: number;
    size: number;
    length: number;
    largeArcFlag: number;
    sweepFlag: number;
}
/** @public */
interface TLArcArrowInfo {
    bindings: TLArrowBindings;
    type: 'arc';
    start: TLArrowPoint;
    end: TLArrowPoint;
    middle: VecLike;
    handleArc: TLArcInfo;
    bodyArc: TLArcInfo;
    isValid: boolean;
}
/** @public */
interface TLStraightArrowInfo {
    bindings: TLArrowBindings;
    type: 'straight';
    start: TLArrowPoint;
    end: TLArrowPoint;
    middle: VecLike;
    isValid: boolean;
    length: number;
}
/** @public */
interface TLElbowArrowInfo {
    type: 'elbow';
    bindings: TLArrowBindings;
    start: TLArrowPoint;
    end: TLArrowPoint;
    elbow: ElbowArrowInfo;
    route: ElbowArrowRoute;
    isValid: boolean;
}
/** @public */
type TLArrowInfo = TLArcArrowInfo | TLStraightArrowInfo | TLElbowArrowInfo;

/** @public */
declare class ArrowShapeUtil extends ShapeUtil<TLArrowShape> {
    static type: "arrow";
    static props: _draw_editor_tlschema.RecordProps<TLArrowShape>;
    static migrations: _draw_editor_store.MigrationSequence;
    options: ArrowShapeOptions;
    canEdit(shape: TLArrowShape): boolean;
    canBind({ toShape }: TLShapeUtilCanBindOpts<TLArrowShape>): boolean;
    canSnap(shape: TLArrowShape): boolean;
    hideResizeHandles(shape: TLArrowShape): boolean;
    hideRotateHandle(shape: TLArrowShape): boolean;
    hideSelectionBoundsBg(shape: TLArrowShape): boolean;
    hideSelectionBoundsFg(shape: TLArrowShape): boolean;
    hideInMinimap(): boolean;
    canBeLaidOut(shape: TLArrowShape, info: TLShapeUtilCanBeLaidOutOpts): boolean;
    getFontFaces(shape: TLArrowShape): _draw_editor_tlschema.TLFontFace[];
    getDefaultProps(): TLArrowShape['props'];
    getGeometry(shape: TLArrowShape): Group2d;
    getHandles(shape: TLArrowShape): TLHandle[];
    getText(shape: TLArrowShape): string;
    onHandleDrag(shape: TLArrowShape, info: TLHandleDragInfo<TLArrowShape>): {
        id: _draw_editor_tlschema.TLShapeId;
        type: "arrow";
        props: {
            bend: number;
        };
    } | {
        id: _draw_editor_tlschema.TLShapeId;
        type: "arrow";
        props: {
            elbowMidPoint: number;
        };
    } | ({
        id: _draw_editor_tlschema.TLShapeId;
        type: "arrow";
        props?: Partial<TLArrowShapeProps> | undefined;
        meta?: Partial<_draw_editor_utils.JsonObject> | undefined;
    } & Partial<Omit<TLArrowShape, "type" | "id" | "props" | "meta">>) | undefined;
    private onArcMidpointHandleDrag;
    private onElbowMidpointHandleDrag;
    private onTerminalHandleDrag;
    onTranslateStart(shape: TLArrowShape): ({
        id: _draw_editor_tlschema.TLShapeId;
        type: "arrow";
        props?: Partial<TLArrowShapeProps> | undefined;
        meta?: Partial<_draw_editor_utils.JsonObject> | undefined;
    } & Partial<Omit<TLArrowShape, "type" | "id" | "props" | "meta">>) | undefined;
    onTranslate(initialShape: TLArrowShape, shape: TLArrowShape): void;
    private readonly _resizeInitialBindings;
    onResize(shape: TLArrowShape, info: TLResizeInfo<TLArrowShape>): {
        props: {
            start: _draw_editor_tlschema.VecModel;
            end: _draw_editor_tlschema.VecModel;
            bend: number;
        };
    };
    onDoubleClickHandle(shape: TLArrowShape, handle: TLHandle): TLShapePartial<TLArrowShape> | void;
    component(shape: TLArrowShape): react__default.JSX.Element | null;
    getIndicatorPath(shape: TLArrowShape): Path2D | {
        path: Path2D;
        clipPath: Path2D;
        additionalPaths: Path2D[];
    } | undefined;
    onEditStart(shape: TLArrowShape): void;
    toSvg(shape: TLArrowShape, ctx: SvgExportContext): react__default.JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    getInterpolatedProps(startShape: TLArrowShape, endShape: TLArrowShape, progress: number): TLArrowShapeProps;
}

/** @public */
type BookmarkShapeUtilDisplayValues = object;
/** @public */
interface BookmarkShapeOptions extends ShapeOptionsWithDisplayValues<TLBookmarkShape, BookmarkShapeUtilDisplayValues> {
}
/** @public */
declare class BookmarkShapeUtil extends BaseBoxShapeUtil<TLBookmarkShape> {
    static type: "bookmark";
    static props: _draw_editor_tlschema.RecordProps<TLBookmarkShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: BookmarkShapeOptions;
    canResize(shape: TLBookmarkShape): boolean;
    hideSelectionBoundsFg(shape: TLBookmarkShape): boolean;
    getText(shape: TLBookmarkShape): string;
    getAriaDescriptor(shape: TLBookmarkShape): string | undefined;
    getDefaultProps(): TLBookmarkShape['props'];
    getGeometry(shape: TLBookmarkShape): Rectangle2d;
    component(shape: TLBookmarkShape): react.JSX.Element;
    getIndicatorPath(shape: TLBookmarkShape): Path2D;
    onBeforeCreate(next: TLBookmarkShape): {
        props: {
            h: number;
            w: number;
            assetId: TLAssetId | null;
            url: string;
        };
        id: _draw_editor_tlschema.TLShapeId;
        typeName: "shape";
        type: "bookmark";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    };
    onBeforeUpdate(prev: TLBookmarkShape, shape: TLBookmarkShape): TLBookmarkShape | undefined;
    getInterpolatedProps(startShape: TLBookmarkShape, endShape: TLBookmarkShape, t: number): TLBookmarkShapeProps;
}

/** @public */
interface DrawShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
    fillColor: string;
    patternFillFallbackColor: string;
}
/** @public */
interface DrawShapeOptions extends ShapeOptionsWithDisplayValues<TLDrawShape, DrawShapeUtilDisplayValues> {
    /**
     * The maximum number of points in a line before the draw tool will begin a new shape.
     * A higher number will lead to poor performance while drawing very long lines.
     */
    readonly maxPointsPerShape: number;
}
/** @public */
declare class DrawShapeUtil extends ShapeUtil<TLDrawShape> {
    static type: "draw";
    static props: _draw_editor_tlschema.RecordProps<TLDrawShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: DrawShapeOptions;
    hideResizeHandles(shape: TLDrawShape): boolean;
    hideRotateHandle(shape: TLDrawShape): boolean;
    hideSelectionBoundsFg(shape: TLDrawShape): boolean;
    getDefaultProps(): TLDrawShape['props'];
    getGeometry(shape: TLDrawShape): Polyline2d | Circle2d;
    component(shape: TLDrawShape): react.JSX.Element;
    getIndicatorPath(shape: TLDrawShape): Path2D;
    toSvg(shape: TLDrawShape, ctx: SvgExportContext): react.JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    onResize(shape: TLDrawShape, info: TLResizeInfo<TLDrawShape>): {
        props: {
            scaleX: number;
            scaleY: number;
        };
    } | undefined;
    expandSelectionOutlinePx(shape: TLDrawShape): number;
    getInterpolatedProps(startShape: TLDrawShape, endShape: TLDrawShape, t: number): TLDrawShapeProps;
}

/** @public */
type TLEmbedResult = {
    definition: TLEmbedDefinition;
    url: string;
    embedUrl: string;
} | undefined;
/**
 * Tests whether an URL supports embedding and returns the result. If we encounter an error, we
 * return undefined.
 *
 * @param inputUrl - The URL to match
 * @param embedConfig - Optional per-embed config, keyed by embed type, passed to `toEmbedUrl`
 * @public
 */
declare function getEmbedInfo(definitions: readonly TLEmbedDefinition[], inputUrl: string, embedConfig?: Record<string, unknown>): TLEmbedResult;

/** @public */
interface EmbedShapeUtilDisplayValues {
    showShadow: boolean;
}
/** @public */
interface EmbedShapeOptions extends ShapeOptionsWithDisplayValues<TLEmbedShape, EmbedShapeUtilDisplayValues> {
    /** The embed definitions to use for this shape util. */
    readonly embedDefinitions: readonly TLEmbedDefinition[];
    /**
     * Per-embed configuration, keyed by embed type. Passed to each definition's `toEmbedUrl` when
     * building its embed URL — for example, an API key for the default Google Maps embed:
     *
     * ```ts
     * EmbedShapeUtil.configure({ embedConfig: { google_maps: { apiKey: '...' } } })
     * ```
     */
    readonly embedConfig?: DefaultEmbedConfig & Record<string, unknown>;
}
/** @public */
declare class EmbedShapeUtil extends BaseBoxShapeUtil<TLEmbedShape> {
    static type: "embed";
    static props: _draw_editor_tlschema.RecordProps<TLEmbedShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: EmbedShapeOptions;
    canEditWhileLocked(shape: TLEmbedShape): boolean;
    private static legacyEmbedDefinitions;
    /** @deprecated - Use `EmbedShapeUtil.configure({ embedDefinitions: [...] })` instead. */
    static setEmbedDefinitions(embedDefinitions: readonly TLEmbedDefinition[]): void;
    private getEmbedDefs;
    getEmbedDefinitions(): readonly TLEmbedDefinition[];
    getEmbedDefinition(url: string): TLEmbedResult;
    /**
     * Resolve the embed's true aspect ratio (for definitions with `sizeToContentAspectRatio`) and
     * correct the shape's size to match. The dimensions come from the URL's OpenGraph metadata via
     * the editor's url asset handler (the same "unfurl" path bookmarks use). The correction is
     * applied without adding to the undo history.
     */
    resolveAspectRatio(shape: TLEmbedShape): Promise<void>;
    /**
     * Resolve the content's aspect ratio from the URL's OpenGraph metadata, fetched through the
     * editor's url asset handler (the "unfurl" service). Returns `undefined` if no usable dimensions
     * are available (e.g. no unfurl service is configured, or the page reports no image size).
     */
    private getContentAspectRatio;
    getText(shape: TLEmbedShape): string;
    getAriaDescriptor(shape: TLEmbedShape): string | undefined;
    hideSelectionBoundsFg(shape: TLEmbedShape): boolean;
    canEdit(shape: TLEmbedShape): boolean;
    canResize(shape: TLEmbedShape): boolean;
    canEditInReadonly(shape: TLEmbedShape): boolean;
    getDefaultProps(): TLEmbedShape['props'];
    getGeometry(shape: TLEmbedShape): _draw_editor_editor.Geometry2d;
    isAspectRatioLocked(shape: TLEmbedShape): boolean;
    /**
     * The minimum width/height a resize of `shape` is allowed to reach. When the embed's aspect ratio
     * is locked, the longer axis's minimum is inflated by the current aspect ratio so that shrinking
     * to the floor keeps the shorter axis at or above the base minimum.
     */
    private getResizeMinBounds;
    onResize(shape: TLEmbedShape, info: TLResizeInfo<TLEmbedShape>): TLEmbedShape;
    component(shape: TLEmbedShape): react.JSX.Element | null;
    getIndicatorPath(shape: TLEmbedShape): Path2D;
    getInterpolatedProps(startShape: TLEmbedShape, endShape: TLEmbedShape, t: number): TLEmbedShapeProps;
}

/** @public */
interface FrameShapeUtilDisplayValues {
    fillColor: string;
    strokeColor: string;
    showColorsFillColor: string;
    showColorsStrokeColor: string;
    headingFillColor: string;
    headingStrokeColor: string;
    headingTextColor: string;
    showColorsHeadingFillColor: string;
    showColorsHeadingStrokeColor: string;
    showColorsHeadingTextColor: string;
}
/** @public */
interface FrameShapeOptions extends ShapeOptionsWithDisplayValues<TLFrameShape, FrameShapeUtilDisplayValues> {
    /**
     * When true, the frame will display colors for the shape's headings and background.
     */
    showColors: boolean;
    /**
     * When true, the frame will resize its children when the frame itself is resized.
     */
    resizeChildren: boolean;
}
/** @public */
declare class FrameShapeUtil extends BaseFrameLikeShapeUtil<TLFrameShape> {
    static type: "frame";
    static props: _draw_editor_tlschema.RecordProps<TLFrameShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: FrameShapeOptions;
    static configure<T extends TLShapeUtilConstructor<any, any>>(this: T, options: T extends new (...args: any[]) => {
        options: infer Options;
    } ? Partial<Options> : never): T;
    canEdit(shape: TLFrameShape, info: TLEditStartInfo): boolean;
    canResize(shape: TLFrameShape): boolean;
    canResizeChildren(shape: TLFrameShape): boolean;
    isExportBoundsContainer(): boolean;
    getDefaultProps(): TLFrameShape['props'];
    getAriaDescriptor(shape: TLFrameShape): string;
    getGeometry(shape: TLFrameShape): Geometry2d;
    getText(shape: TLFrameShape): string | undefined;
    component(shape: TLFrameShape): react.JSX.Element;
    toSvg(shape: TLFrameShape, ctx: SvgExportContext): react.JSX.Element;
    getIndicatorPath(shape: TLFrameShape): Path2D;
    getInterpolatedProps(startShape: TLFrameShape, endShape: TLFrameShape, t: number): TLFrameShapeProps;
    onDoubleClickEdge(shape: TLFrameShape, info: TLClickEventInfo): {
        id: _draw_editor_tlschema.TLShapeId;
        type: "frame";
        x: number;
        y: number;
        props: {
            w: number;
            h: number;
        };
    } | undefined;
    onDoubleClickCorner(shape: TLFrameShape): {
        id: _draw_editor_tlschema.TLShapeId;
        type: "frame";
    };
}

/**
 * Defines the behavior for a geo shape type. Every built-in geo type is
 * registered through this same interface (see {@link defaultGeoTypeDefinitions}),
 * and consumers can register additional types via
 * {@link @draw-editor/tldraw#GeoShapeUtil.configure | GeoShapeUtil.configure()}.
 *
 * @public
 */
interface GeoTypeDefinition {
    /**
     * Generate the path geometry for this geo type.
     *
     * @param w - The width of the shape (already clamped to min 1)
     * @param h - The height of the shape (already clamped to min 1, includes growY)
     * @param shape - The full geo shape record, for access to props like id, dash, fill, etc.
     * @param strokeWidth - The scaled stroke width (strokeWidth * scale)
     */
    getPath(w: number, h: number, shape: TLGeoShape, strokeWidth: number): PathBuilder;
    /** Snap behavior: 'polygon' snaps to vertices + center, 'blobby' snaps to center only. */
    snapType: 'polygon' | 'blobby';
    /** Default creation size when clicking (not dragging). Defaults to 200x200. */
    defaultSize?: {
        w: number;
        h: number;
    };
    /** Icon name for the style panel geo picker. */
    icon: string;
    /**
     * Optional double-click handler. Return an object with partial props to update the shape,
     * or void to do nothing.
     */
    onDoubleClick?(shape: TLGeoShape): {
        props: Partial<TLGeoShape['props']>;
    } | void;
}
/**
 * Built-in geo type definitions keyed by their `geo` prop value. Every default
 * geo type (rectangle, ellipse, cloud, etc.) is registered here. The same
 * registry powers path generation, handle snapping, the style panel picker,
 * and creation defaults — so custom types added through
 * {@link @draw-editor/tldraw#GeoShapeUtil.configure | GeoShapeUtil.configure()} get
 * the same treatment as the built-ins.
 *
 * The key order here defines the visual order of items in the geo style panel
 * picker.
 *
 * @public
 */
declare const defaultGeoTypeDefinitions: {
    readonly rectangle: {
        readonly snapType: "polygon";
        readonly icon: "geo-rectangle";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly ellipse: {
        readonly snapType: "blobby";
        readonly icon: "geo-ellipse";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly triangle: {
        readonly snapType: "polygon";
        readonly icon: "geo-triangle";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly diamond: {
        readonly snapType: "polygon";
        readonly icon: "geo-diamond";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly star: {
        readonly snapType: "polygon";
        readonly icon: "geo-star";
        readonly defaultSize: {
            readonly w: 200;
            readonly h: 190;
        };
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly pentagon: {
        readonly snapType: "polygon";
        readonly icon: "geo-pentagon";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly hexagon: {
        readonly snapType: "polygon";
        readonly icon: "geo-hexagon";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly octagon: {
        readonly snapType: "polygon";
        readonly icon: "geo-octagon";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly rhombus: {
        readonly snapType: "polygon";
        readonly icon: "geo-rhombus";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'rhombus-2': {
        readonly snapType: "polygon";
        readonly icon: "geo-rhombus-2";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly oval: {
        readonly snapType: "blobby";
        readonly icon: "geo-oval";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly trapezoid: {
        readonly snapType: "polygon";
        readonly icon: "geo-trapezoid";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'arrow-left': {
        readonly snapType: "polygon";
        readonly icon: "geo-arrow-left";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'arrow-up': {
        readonly snapType: "polygon";
        readonly icon: "geo-arrow-up";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'arrow-down': {
        readonly snapType: "polygon";
        readonly icon: "geo-arrow-down";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'arrow-right': {
        readonly snapType: "polygon";
        readonly icon: "geo-arrow-right";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly cloud: {
        readonly snapType: "blobby";
        readonly icon: "geo-cloud";
        readonly defaultSize: {
            readonly w: 300;
            readonly h: 180;
        };
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly 'x-box': {
        readonly snapType: "polygon";
        readonly icon: "geo-x-box";
        readonly getPath: (w: number, h: number, shape: TLGeoShape, strokeWidth: number) => PathBuilder;
    };
    readonly 'check-box': {
        readonly snapType: "polygon";
        readonly icon: "geo-check-box";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
    readonly heart: {
        readonly snapType: "blobby";
        readonly icon: "geo-heart";
        readonly getPath: (w: number, h: number, shape: TLGeoShape) => PathBuilder;
    };
};
/**
 * Look up a geo type definition by name, checking custom types first then
 * falling back to the built-in registry.
 *
 * @public
 */
declare function getGeoTypeDefinition(name: string, customGeoTypes?: Record<string, GeoTypeDefinition>): GeoTypeDefinition | undefined;

/** @public */
interface GeoShapeUtilDisplayValues {
    strokeColor: string;
    strokeRoundness: number;
    strokeWidth: number;
    fillColor: string;
    patternFillFallbackColor: string;
    labelColor: string;
    labelFontFamily: string;
    labelFontSize: number;
    labelMinWidth: number;
    labelExtraPadding: number;
    labelLineHeight: number;
    labelFontWeight: string;
    labelFontVariant: string;
    labelFontStyle: string;
    labelHorizontalAlign: 'start' | 'center' | 'end';
    labelVerticalAlign: 'start' | 'middle' | 'end';
    labelPadding: number;
    labelEdgeMargin: number;
    minSizeWithLabel: number;
}
/** @public */
interface GeoShapeOptions extends ShapeOptionsWithDisplayValues<TLGeoShape, GeoShapeUtilDisplayValues> {
    showTextOutline: boolean;
    /**
     * A map of custom geo type definitions. Each key becomes a new value for
     * {@link @draw-editor/editor#GeoShapeGeoStyle} that can be used in the style panel
     * and on shapes. Custom geo types inherit all standard geo shape behavior
     * (labels, resizing, styling, etc.).
     *
     * @example
     * ```ts
     * const MyGeoShapeUtil = GeoShapeUtil.configure({
     *   customGeoTypes: {
     *     'my-shape': {
     *       getPath: (w, h) => new PathBuilder().moveTo(0, 0).lineTo(w, 0).lineTo(w, h).lineTo(0, h).close(),
     *       snapType: 'polygon',
     *       icon: 'geo-rectangle',
     *     },
     *   },
     * })
     * ```
     */
    customGeoTypes?: Record<string, GeoTypeDefinition>;
}
/** @public */
declare class GeoShapeUtil extends BaseBoxShapeUtil<TLGeoShape> {
    static type: "geo";
    static props: _draw_editor_tlschema.RecordProps<TLGeoShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    static configure<T extends TLShapeUtilConstructor<any, any>>(this: T, options: T extends new (...args: any[]) => {
        options: infer Options;
    } ? Partial<Options> : never): T;
    options: GeoShapeOptions;
    canEdit(shape: TLGeoShape): boolean;
    getDefaultProps(): TLGeoShape['props'];
    getGeometry(shape: TLGeoShape): Group2d;
    getHandleSnapGeometry(shape: TLGeoShape): HandleSnapGeometry;
    getText(shape: TLGeoShape): string;
    getFontFaces(shape: TLGeoShape): _draw_editor_tlschema.TLFontFace[];
    component(shape: TLGeoShape): react.JSX.Element;
    getIndicatorPath(shape: TLGeoShape): Path2D | undefined;
    toSvg(shape: TLGeoShape, ctx: SvgExportContext): react.JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    onResize(shape: TLGeoShape, { handle, newPoint, scaleX, scaleY, initialShape }: TLResizeInfo<TLGeoShape>): {
        x: number;
        y: number;
        props: {
            flipX: boolean;
            flipY: boolean;
            w: number;
            h: number;
            growY: number;
        };
    };
    onBeforeCreate(shape: TLGeoShape): {
        props: {
            growY: number;
            geo: _draw_editor_tlschema.TLGeoShapeGeoStyle;
            dash: _draw_editor_tlschema.TLDefaultDashStyle;
            url: string;
            w: number;
            h: number;
            scale: number;
            flipX: boolean;
            flipY: boolean;
            labelColor: _draw_editor_tlschema.TLDefaultColorStyle;
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            fill: _draw_editor_tlschema.TLDefaultFillStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            font: _draw_editor_tlschema.TLDefaultFontStyle;
            align: _draw_editor_tlschema.TLDefaultHorizontalAlignStyle;
            verticalAlign: _draw_editor_tlschema.TLDefaultVerticalAlignStyle;
            richText: _draw_editor_tlschema.TLRichText;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "geo";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
    onBeforeUpdate(prev: TLGeoShape, next: TLGeoShape): {
        props: {
            growY: number;
            geo: _draw_editor_tlschema.TLGeoShapeGeoStyle;
            dash: _draw_editor_tlschema.TLDefaultDashStyle;
            url: string;
            w: number;
            h: number;
            scale: number;
            flipX: boolean;
            flipY: boolean;
            labelColor: _draw_editor_tlschema.TLDefaultColorStyle;
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            fill: _draw_editor_tlschema.TLDefaultFillStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            font: _draw_editor_tlschema.TLDefaultFontStyle;
            align: _draw_editor_tlschema.TLDefaultHorizontalAlignStyle;
            verticalAlign: _draw_editor_tlschema.TLDefaultVerticalAlignStyle;
            richText: _draw_editor_tlschema.TLRichText;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "geo";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
    onDoubleClick(shape: TLGeoShape): {
        props: {
            geo: "check-box";
        };
        id: TLShapeId;
        typeName: "shape";
        type: "geo";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | {
        props: {
            geo: "rectangle";
        };
        id: TLShapeId;
        typeName: "shape";
        type: "geo";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | {
        props: {
            geo: _draw_editor_tlschema.TLGeoShapeGeoStyle;
            dash: _draw_editor_tlschema.TLDefaultDashStyle;
            url: string;
            w: number;
            h: number;
            growY: number;
            scale: number;
            flipX: boolean;
            flipY: boolean;
            labelColor: _draw_editor_tlschema.TLDefaultColorStyle;
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            fill: _draw_editor_tlschema.TLDefaultFillStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            font: _draw_editor_tlschema.TLDefaultFontStyle;
            align: _draw_editor_tlschema.TLDefaultHorizontalAlignStyle;
            verticalAlign: _draw_editor_tlschema.TLDefaultVerticalAlignStyle;
            richText: _draw_editor_tlschema.TLRichText;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "geo";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
    getInterpolatedProps(startShape: TLGeoShape, endShape: TLGeoShape, t: number): TLGeoShapeProps;
    /**
     * Get the unscaled dimensions from a geo shape's props
     */
    private getUnscaledGeoProps;
    /**
     * Calculate the growY needed to fit a label within a shape.
     * Returns null if no change is needed, otherwise returns the new unscaled growY value.
     */
    private calculateGrowY;
    /**
     * Calculate expanded dimensions when adding a label to a shape for the first time.
     * Ensures the shape meets minimum size requirements and is square if originally small.
     */
    private expandShapeForFirstLabel;
    private _labelSizesForGeoCache;
    /**
     * Get the cached label size for the shape. Don't call with empty rich text.
     */
    private getUnscaledLabelSize;
    /**
     * Expensively measure the unscaled label size for the shape. Avoid using it if we can.
     */
    private measureUnscaledLabelSize;
}

/** @public */
interface HighlightShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
    underlayOpacity: number;
    overlayOpacity: number;
}
/** @public */
interface HighlightShapeOptions extends ShapeOptionsWithDisplayValues<TLHighlightShape, HighlightShapeUtilDisplayValues> {
    /**
     * The maximum number of points in a line before the draw tool will begin a new shape.
     * A higher number will lead to poor performance while drawing very long lines.
     */
    readonly maxPointsPerShape: number;
}
/** @public */
declare class HighlightShapeUtil extends ShapeUtil<TLHighlightShape> {
    static type: "highlight";
    static props: _draw_editor_tlschema.RecordProps<TLHighlightShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: HighlightShapeOptions;
    hideResizeHandles(shape: TLHighlightShape): boolean;
    hideRotateHandle(shape: TLHighlightShape): boolean;
    hideSelectionBoundsFg(shape: TLHighlightShape): boolean;
    getDefaultProps(): TLHighlightShape['props'];
    getGeometry(shape: TLHighlightShape): Polygon2d | Circle2d;
    component(shape: TLHighlightShape): react.JSX.Element;
    backgroundComponent(shape: TLHighlightShape): react.JSX.Element;
    getIndicatorPath(shape: TLHighlightShape): Path2D;
    toSvg(shape: TLHighlightShape, ctx: SvgExportContext): react.JSX.Element;
    toBackgroundSvg(shape: TLHighlightShape, ctx: SvgExportContext): react.JSX.Element;
    onResize(shape: TLHighlightShape, info: TLResizeInfo<TLHighlightShape>): {
        props: {
            scaleX: number;
            scaleY: number;
        };
    } | undefined;
    getInterpolatedProps(startShape: TLHighlightShape, endShape: TLHighlightShape, t: number): TLHighlightShapeProps;
}

/** @public */
interface ImageShapeUtilDisplayValues {
}
/** @public */
interface ImageShapeOptions extends ShapeOptionsWithDisplayValues<TLImageShape, ImageShapeUtilDisplayValues> {
}
/** @public */
declare class ImageShapeUtil extends BaseBoxShapeUtil<TLImageShape> {
    static type: "image";
    static props: _draw_editor_tlschema.RecordProps<TLImageShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    static handledAssetTypes: readonly ["image"];
    options: ImageShapeOptions;
    isAspectRatioLocked(shape: TLImageShape): boolean;
    canCrop(shape: TLImageShape): boolean;
    isExportBoundsContainer(): boolean;
    getDefaultProps(): TLImageShape['props'];
    createShapeForAsset(asset: TLAsset, position: VecModel): TLShapePartial | null;
    getGeometry(shape: TLImageShape): Geometry2d;
    getAriaDescriptor(shape: TLImageShape): string;
    onResize(shape: TLImageShape, info: TLResizeInfo<TLImageShape>): TLImageShape;
    component(shape: TLImageShape): react.JSX.Element;
    getIndicatorPath(shape: TLImageShape): Path2D | undefined;
    toSvg(shape: TLImageShape, ctx: SvgExportContext): Promise<react.JSX.Element | null>;
    onDoubleClickEdge(shape: TLImageShape): void;
    getInterpolatedProps(startShape: TLImageShape, endShape: TLImageShape, t: number): TLImageShapeProps;
}

/** @public */
interface LineShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
}
/** @public */
interface LineShapeOptions extends ShapeOptionsWithDisplayValues<TLLineShape, LineShapeUtilDisplayValues> {
}
/** @public */
declare class LineShapeUtil extends ShapeUtil<TLLineShape> {
    static type: "line";
    static props: _draw_editor_tlschema.RecordProps<TLLineShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: LineShapeOptions;
    hideResizeHandles(shape: TLLineShape): boolean;
    hideRotateHandle(shape: TLLineShape): boolean;
    hideSelectionBoundsFg(shape: TLLineShape): boolean;
    hideSelectionBoundsBg(shape: TLLineShape): boolean;
    hideInMinimap(): boolean;
    getDefaultProps(): TLLineShape['props'];
    getGeometry(shape: TLLineShape): PathBuilderGeometry2d;
    getHandles(shape: TLLineShape): TLHandle[];
    onResize(shape: TLLineShape, info: TLResizeInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: {
                    id: string;
                    index: _draw_editor_utils.IndexKey;
                    x: number;
                    y: number;
                };
            };
        };
    };
    onBeforeCreate(next: TLLineShape): void | TLLineShape;
    onHandleDrag(shape: TLLineShape, { handle }: TLHandleDragInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: TLLineShapePoint | {
                    id: string;
                    index: _draw_editor_utils.IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            dash: _draw_editor_tlschema.TLDefaultDashStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            spline: _draw_editor_tlschema.TLLineShapeSplineStyle;
            scale: number;
        };
        id: _draw_editor_tlschema.TLShapeId;
        typeName: "shape";
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    };
    onHandleDragStart(shape: TLLineShape, { handle }: TLHandleDragInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: TLLineShapePoint | {
                    id: _draw_editor_utils.IndexKey;
                    index: _draw_editor_utils.IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            dash: _draw_editor_tlschema.TLDefaultDashStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            spline: _draw_editor_tlschema.TLLineShapeSplineStyle;
            scale: number;
        };
        id: _draw_editor_tlschema.TLShapeId;
        typeName: "shape";
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
    component(shape: TLLineShape): react.JSX.Element;
    getIndicatorPath(shape: TLLineShape): Path2D;
    toSvg(shape: TLLineShape, ctx: SvgExportContext): react.JSX.Element;
    getHandleSnapGeometry(shape: TLLineShape): HandleSnapGeometry;
    getInterpolatedProps(startShape: TLLineShape, endShape: TLLineShape, t: number): TLLineShape['props'];
}

/** @public */
interface TLNoteShapeAttributionProps {
    /** The note shape the attribution belongs to. */
    shape: TLNoteShape;
    /** The full display name of the user who last edited the note's text. */
    name: string;
    /** The first name (the part shown in the badge). */
    firstName: string;
    /** The label color to use for the badge. */
    color: string;
    /** The note's scale. Only meaningful for the `'canvas'` variant. */
    scale: number;
    /**
     * Where the attribution is being rendered. The `'canvas'` variant renders the interactive badge
     * (with a tooltip); the `'export'` variant renders static markup suitable for an SVG/PNG export.
     */
    variant: 'canvas' | 'export';
}
/**
 * The default attribution badge shown in the corner of a note shape — the display name of the user
 * who last edited the note's text.
 *
 * Override it (or hide it) with the note shape util's `AttributionComponent` option:
 *
 * ```tsx
 * // hide the attribution badge
 * <Tldraw shapeUtils={[NoteShapeUtil.configure({ AttributionComponent: null })]} />
 *
 * // render your own
 * <Tldraw shapeUtils={[NoteShapeUtil.configure({ AttributionComponent: (props) => <MyBadge {...props} /> })]} />
 * ```
 *
 * @public @react
 */
declare function DefaultNoteShapeAttribution({ name, firstName, color, scale, variant, }: TLNoteShapeAttributionProps): react.JSX.Element;
/**
 * The component used to render a note shape's attribution badge, or `null` to hide it.
 *
 * @public
 */
type TLNoteShapeAttributionComponent = ComponentType<TLNoteShapeAttributionProps> | null;

/** @public */
interface NoteShapeUtilDisplayValues {
    noteWidth: number;
    noteHeight: number;
    noteBackgroundColor: string;
    borderColor: string;
    borderWidth: number;
    labelColor: string;
    labelFontFamily: string;
    labelFontSize: number;
    labelLineHeight: number;
    labelFontWeight: string;
    labelFontVariant: string;
    labelFontStyle: string;
    labelPadding: number;
    labelHorizontalAlign: 'start' | 'center' | 'end';
    labelVerticalAlign: 'start' | 'middle' | 'end';
}
/** @public */
interface NoteShapeOptions extends ShapeOptionsWithDisplayValues<TLNoteShape, NoteShapeUtilDisplayValues> {
    /**
     * How should the note shape resize? By default it does not resize (except automatically based on its text content),
     * but you can set it to be user-resizable using scale.
     */
    resizeMode: 'none' | 'scale';
    /**
     * The component used to render the note's "last edited by" attribution badge, both on the canvas
     * and in image exports. Defaults to {@link DefaultNoteShapeAttribution}. Set it to `null` to hide
     * the badge, or provide your own component (receiving {@link TLNoteShapeAttributionProps}) to
     * replace it.
     *
     * @example
     * ```tsx
     * // hide the badge
     * NoteShapeUtil.configure({ AttributionComponent: null })
     *
     * // render your own
     * NoteShapeUtil.configure({ AttributionComponent: (props) => <MyBadge {...props} /> })
     * ```
     */
    AttributionComponent: TLNoteShapeAttributionComponent;
}
/** @public */
declare class NoteShapeUtil extends ShapeUtil<TLNoteShape> {
    static type: "note";
    static props: _draw_editor_tlschema.RecordProps<TLNoteShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: NoteShapeOptions;
    canEdit(shape: TLNoteShape): boolean;
    hideResizeHandles(shape: TLNoteShape): boolean;
    isAspectRatioLocked(shape: TLNoteShape): boolean;
    hideSelectionBoundsFg(shape: TLNoteShape): boolean;
    getDefaultProps(): TLNoteShape['props'];
    getGeometry(shape: TLNoteShape): Group2d;
    getHandles(shape: TLNoteShape): TLHandle[];
    onResize(shape: any, info: TLResizeInfo<any>): {
        x: number;
        y: number;
        props: {
            scale: number;
        };
    } | undefined;
    getText(shape: TLNoteShape): string;
    getReferencedUserIds(shape: TLNoteShape): string[];
    getFontFaces(shape: TLNoteShape): _draw_editor_tlschema.TLFontFace[];
    component(shape: TLNoteShape): react.JSX.Element;
    getIndicatorPath(shape: TLNoteShape): Path2D;
    toSvg(shape: TLNoteShape, ctx: SvgExportContext): react.JSX.Element;
    onBeforeCreate(next: TLNoteShape): {
        props: {
            growY: number;
            fontSizeAdjustment: number;
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            labelColor: _draw_editor_tlschema.TLDefaultColorStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            font: _draw_editor_tlschema.TLDefaultFontStyle;
            align: _draw_editor_tlschema.TLDefaultHorizontalAlignStyle;
            verticalAlign: _draw_editor_tlschema.TLDefaultVerticalAlignStyle;
            url: string;
            richText: _draw_editor_tlschema.TLRichText;
            scale: number;
            textLastEditedBy: string | null;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "note";
        x: number;
        y: number;
        rotation: number;
        index: IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
    onBeforeDuplicate(_source: TLNoteShape, duplicate: TLNoteShape): TLNoteShape | undefined;
    onBeforeUpdate(prev: TLNoteShape, next: TLNoteShape): TLNoteShape | undefined;
    getInterpolatedProps(startShape: TLNoteShape, endShape: TLNoteShape, t: number): TLNoteShapeProps;
    /**
     * Get the growY and fontSizeAdjustment for a shape.
     */
    private getNoteSizeAdjustments;
    private _labelSizesForNoteCache;
    /**
     * Get the cached label size for the shape.
     */
    private getLabelSize;
    /**
     * Expensively measure the label size for a note shape.
     */
    private measureNoteLabelSize;
}

/** @public */
interface TextShapeUtilDisplayValues {
    color: string;
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: string;
    fontStyle: string;
    fontVariant: string;
}
/** @public */
interface TextShapeOptions extends ShapeOptionsWithDisplayValues<TLTextShape, TextShapeUtilDisplayValues> {
    /** How much addition padding should be added to the horizontal geometry of the shape when binding to an arrow? */
    extraArrowHorizontalPadding: number;
    /** Whether to show the outline of the text shape (using the same color as the canvas). This helps with overlapping shapes. It does not show up on Safari, where text outline is a performance issues. */
    showTextOutline: boolean;
}
/** @public */
declare class TextShapeUtil extends ShapeUtil<TLTextShape> {
    static type: "text";
    static props: _draw_editor_tlschema.RecordProps<TLTextShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    options: TextShapeOptions;
    getDefaultProps(): TLTextShape['props'];
    getMinDimensions(shape: TLTextShape): {
        width: number;
        height: number;
    };
    getGeometry(shape: TLTextShape, opts: TLGeometryOpts): Rectangle2d;
    getFontFaces(shape: TLTextShape): _draw_editor_tlschema.TLFontFace[];
    getText(shape: TLTextShape): string;
    canEdit(shape: TLTextShape): boolean;
    isAspectRatioLocked(shape: TLTextShape): boolean;
    component(shape: TLTextShape): react.JSX.Element;
    getIndicatorPath(shape: TLTextShape): Path2D | undefined;
    toSvg(shape: TLTextShape, ctx: SvgExportContext): react.JSX.Element;
    onResize(shape: TLTextShape, info: TLResizeInfo<TLTextShape>): {
        x: number;
        y: number;
        props: {
            scale: number;
        };
        id: TLShapeId;
        type: "text";
    } | {
        id: TLShapeId;
        type: "text";
        x: number;
        y: number;
        props: {
            w: number;
            autoSize: boolean;
        };
    };
    onEditEnd(shape: TLTextShape): void;
    onBeforeUpdate(prev: TLTextShape, next: TLTextShape): {
        x: number;
        y: number;
        props: {
            w: number;
            color: _draw_editor_tlschema.TLDefaultColorStyle;
            size: _draw_editor_tlschema.TLDefaultSizeStyle;
            font: _draw_editor_tlschema.TLDefaultFontStyle;
            textAlign: _draw_editor_tlschema.TLDefaultTextAlignStyle;
            richText: _draw_editor_tlschema.TLRichText;
            scale: number;
            autoSize: boolean;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "text";
        rotation: number;
        index: _draw_editor_utils.IndexKey;
        parentId: _draw_editor_tlschema.TLParentId;
        isLocked: boolean;
        opacity: _draw_editor_tlschema.TLOpacityType;
        meta: _draw_editor_utils.JsonObject;
    } | undefined;
}

/** @public */
interface VideoShapeUtilDisplayValues {
}
/** @public */
interface VideoShapeOptions extends ShapeOptionsWithDisplayValues<TLVideoShape, VideoShapeUtilDisplayValues> {
    /**
     * Should videos play automatically?
     */
    autoplay: boolean;
}
/** @public */
declare class VideoShapeUtil extends BaseBoxShapeUtil<TLVideoShape> {
    static type: "video";
    static props: _draw_editor_tlschema.RecordProps<TLVideoShape>;
    static migrations: _draw_editor_tlschema.TLPropsMigrations;
    static handledAssetTypes: readonly ["video"];
    options: VideoShapeOptions;
    canEdit(shape: TLVideoShape): boolean;
    isAspectRatioLocked(shape: TLVideoShape): boolean;
    getDefaultProps(): TLVideoShape['props'];
    createShapeForAsset(asset: TLAsset, position: VecModel): TLShapePartial | null;
    getAriaDescriptor(shape: TLVideoShape): string;
    component(shape: TLVideoShape): react.JSX.Element;
    getIndicatorPath(shape: TLVideoShape): Path2D;
    toSvg(shape: TLVideoShape, ctx: SvgExportContext): Promise<react.JSX.Element | null>;
}

/** @public */
declare const defaultShapeUtils: readonly [typeof TextShapeUtil, typeof BookmarkShapeUtil, typeof DrawShapeUtil, typeof GeoShapeUtil, typeof NoteShapeUtil, typeof LineShapeUtil, typeof FrameShapeUtil, typeof ArrowShapeUtil, typeof HighlightShapeUtil, typeof EmbedShapeUtil, typeof ImageShapeUtil, typeof VideoShapeUtil];

/** @public */
declare function registerDefaultSideEffects(editor: Editor): () => void;

/** @public */
declare class EraserTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static children(): TLStateNodeConstructor[];
    info: {
        onInteractionEnd?: string;
    };
    onEnter(info?: {
        onInteractionEnd?: string;
    }): void;
    onExit(): void;
    maybeReturnToOriginatingTool(): void;
}

/** @public */
declare class HandTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static children(): TLStateNodeConstructor[];
    onDoubleClick(info: TLClickEventInfo): void;
}

/** @public */
declare class LaserTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    static isLockable: boolean;
    private sessionId;
    onEnter(): void;
    onExit(): void;
    onCancel(): void;
    /**
     * Get the current laser session ID, or create a new one if none exists or the current one is fading.
     */
    getSessionId(): string;
}

/** @public */
declare class SelectTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    reactor: undefined | (() => void);
    static children(): TLStateNodeConstructor[];
    cleanUpDuplicateProps(): void;
    onEnter(): void;
    onExit(): void;
}

/** @public */
declare class ZoomTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    static isLockable: boolean;
    info: TLPointerEventInfo & {
        onInteractionEnd?: string;
    };
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd: string;
    }): void;
    onExit(): void;
    onKeyDown(): void;
    onKeyUp(info: TLKeyboardEventInfo): void;
    onInterrupt(): void;
    private complete;
    private updateCursor;
}

/** @public */
declare const defaultTools: readonly [typeof EraserTool, typeof HandTool, typeof LaserTool, typeof ZoomTool, typeof SelectTool];

/**
 * Options passed to {@link updateArrowTargetState}.
 *
 * @public
 */
interface UpdateArrowTargetStateOpts {
    editor: Editor;
    pointInPageSpace: VecLike;
    arrow: TLArrowShape | undefined;
    isPrecise: boolean;
    currentBinding: TLArrowBinding | undefined;
    /** The binding from the opposite end of the arrow, if one exists. */
    oppositeBinding: TLArrowBinding | undefined;
}
/**
 * State representing what we're pointing to when drawing or updating an arrow. You can get this
 * state using {@link getArrowTargetState}, and update it as part of an arrow interaction with
 * {@link updateArrowTargetState} or {@link clearArrowTargetState}.
 *
 * @public
 */
interface ArrowTargetState {
    target: TLShape;
    arrowKind: TLArrowShapeKind;
    handlesInPageSpace: {
        top: {
            point: VecLike;
            isEnabled: boolean;
        };
        bottom: {
            point: VecLike;
            isEnabled: boolean;
        };
        left: {
            point: VecLike;
            isEnabled: boolean;
        };
        right: {
            point: VecLike;
            isEnabled: boolean;
        };
    };
    isExact: boolean;
    isPrecise: boolean;
    centerInPageSpace: VecLike;
    anchorInPageSpace: VecLike;
    snap: ElbowArrowSnap;
    normalizedAnchor: VecLike;
}
/**
 * Get the current arrow target state for an editor. See {@link ArrowTargetState} for more
 * information.
 *
 * @public
 */
declare function getArrowTargetState(editor: Editor): ArrowTargetState | null;
/**
 * Clear the current arrow target state for an editor. See {@link ArrowTargetState} for more
 * information.
 *
 * @public
 */
declare function clearArrowTargetState(editor: Editor): void;
/**
 * Update the current arrow target state for an editor. See {@link ArrowTargetState} for more
 * information.
 *
 * @public
 */
declare function updateArrowTargetState({ editor, pointInPageSpace, arrow, isPrecise, currentBinding, oppositeBinding, }: UpdateArrowTargetStateOpts): ArrowTargetState | null;

/** @public */
declare function getArrowInfo(editor: Editor, shape: TLArrowShape | TLShapeId): TLArrowInfo | undefined;

/**
 * Creates a bookmark shape from a URL.
 *
 * The shape is created immediately as a placeholder so the user gets visible
 * feedback at the paste location, and the bookmark metadata (title, description,
 * image, favicon) is fetched in the background. Once metadata resolves, the
 * shape is patched with the resulting asset. If the fetch fails, the shape is
 * left as a URL-only bookmark.
 *
 * @returns A Result containing the created bookmark shape or an error
 * @public
 */
declare function createBookmarkFromUrl(editor: Editor, { url, center, }: {
    url: string;
    center?: {
        x: number;
        y: number;
    };
}): Promise<Result<TLBookmarkShape, string>>;

/** @public */
interface CropBoxOptions {
    minWidth?: number;
    minHeight?: number;
}
/** @public */
declare function getDefaultCrop(): TLShapeCrop;
/** @public */
type ASPECT_RATIO_OPTION = 'original' | 'square' | 'circle' | 'landscape' | 'portrait' | 'wide';
/** @public */
declare const ASPECT_RATIO_OPTIONS: ASPECT_RATIO_OPTION[];
/** @public */
declare const ASPECT_RATIO_TO_VALUE: Record<ASPECT_RATIO_OPTION, number>;
/**
 * Original (uncropped) width and height of shape.
 *
 * @public
 */
declare function getUncroppedSize(shapeSize: {
    w: number;
    h: number;
}, crop: TLShapeCrop | null): {
    w: number;
    h: number;
};
/** @public */
declare function getCropBox<T extends ShapeWithCrop>(shape: T, info: TLCropInfo<T>, opts?: CropBoxOptions): {
    id: TLShapeId;
    type: T['type'];
    x: number;
    y: number;
    props: ShapeWithCrop['props'];
} | undefined;

/** @public */
declare function getFontFamily(theme: TLTheme, font: string): string;

/** @public */
interface TLDefaultFont {
    normal: {
        normal: TLFontFace;
        bold: TLFontFace;
    };
    italic: {
        normal: TLFontFace;
        bold: TLFontFace;
    };
}
/** @public */
interface TLDefaultFonts {
    tldraw_draw: TLDefaultFont;
    tldraw_sans: TLDefaultFont;
    tldraw_serif: TLDefaultFont;
    tldraw_mono: TLDefaultFont;
}
/** @public */
declare const DefaultFontFaces: TLDefaultFonts;
/** @public */
declare const allDefaultFontFaces: TLFontFace[];

/**
 * ## getStroke
 *
 * Get an array of points describing a polygon that surrounds the input points.
 *
 * @param points - An array of points (as `[x, y, pressure]` or `{x, y, pressure}`). Pressure is
 *   optional in both cases.
 * @param options - An object with options.
 * @public
 */
declare function getStroke(points: VecLike[], options?: StrokeOptions): Vec[];

/**
 * ## getStrokeOutlinePoints
 *
 * Get an array of points (as `[x, y]`) representing the outline of a stroke.
 *
 * @param points - An array of StrokePoints as returned from `getStrokePoints`.
 * @param options - An object with options.
 * @public
 */
declare function getStrokeOutlinePoints(strokePoints: StrokePoint[], options?: StrokeOptions): Vec[];

/**
 * ## getStrokePoints
 *
 * Get an array of points as objects with an adjusted point, pressure, vector, distance, and
 * runningLength.
 *
 * @param points - An array of points (as `[x, y, pressure]` or `{x, y, pressure}`). Pressure is
 *   optional in both cases.
 * @param options - An object with options.
 * @public
 */
declare function getStrokePoints(rawInputPoints: VecLike[], options?: StrokeOptions): StrokePoint[];

/**
 * Turn an array of stroke points into a path of quadratic curves.
 *
 * The path uses relative commands with coordinates rounded to hundredths of a pixel, which
 * renders identically to the absolute 4-decimal form but is much smaller and faster to build.
 *
 * @param points - The stroke points returned from perfect-freehand
 * @param closed - Whether the shape is closed
 *
 * @public
 */
declare function getSvgPathFromStrokePoints(points: StrokePoint[], closed?: boolean): string;

/** @public */
interface PlainTextLabelProps {
    shapeId: TLShapeId;
    type: ExtractShapeByProps<{
        text: string;
    }>['type'];
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
    textAlign: 'start' | 'center' | 'end';
    verticalAlign: 'start' | 'middle' | 'end';
    wrap?: boolean;
    text?: string;
    labelColor: string;
    bounds?: Box;
    isSelected: boolean;
    onKeyDown?(e: KeyboardEvent): void;
    classNamePrefix?: string;
    style?: react__default.CSSProperties;
    textWidth?: number;
    textHeight?: number;
    padding?: number;
    showTextOutline?: boolean;
}
/**
 * Renders a text label that can be used inside of shapes.
 * The component has the ability to be edited in place and furthermore
 * supports rich text editing.
 *
 * @public @react
 */
declare const PlainTextLabel: react__default.MemoExoticComponent<({ shapeId, type, text: plaintext, labelColor, fontFamily, fontSize, lineHeight, textAlign, verticalAlign, wrap, isSelected, padding, onKeyDown: handleKeyDownCustom, classNamePrefix, style, textWidth, textHeight, showTextOutline, }: PlainTextLabelProps) => react__default.JSX.Element | null>;

/** @public */
interface RichTextLabelProps {
    shapeId: TLShapeId;
    type: ExtractShapeByProps<{
        richText: TLRichText;
    }>['type'];
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
    textAlign: 'start' | 'center' | 'end';
    verticalAlign: 'start' | 'middle' | 'end';
    wrap?: boolean;
    richText?: TLRichText;
    labelColor: string;
    bounds?: Box;
    isSelected: boolean;
    onKeyDown?(e: KeyboardEvent): void;
    classNamePrefix?: string;
    style?: react__default.CSSProperties;
    textWidth?: number;
    textHeight?: number;
    padding?: number;
    hasCustomTabBehavior?: boolean;
    showTextOutline?: boolean;
}
/**
 * Renders a text label that can be used inside of shapes.
 * The component has the ability to be edited in place and furthermore
 * supports rich text editing.
 *
 * @public @react
 */
declare const RichTextLabel: react__default.MemoExoticComponent<({ shapeId, type, richText, labelColor, fontFamily, fontSize, lineHeight, textAlign, verticalAlign, wrap, isSelected, padding, onKeyDown: handleKeyDownCustom, classNamePrefix, style, textWidth, textHeight, hasCustomTabBehavior, showTextOutline, }: RichTextLabelProps) => react__default.JSX.Element | null>;
/** @public */
interface RichTextSVGProps {
    bounds: Box;
    richText: TLRichText;
    fontSize: number;
    fontFamily: string;
    lineHeight: number;
    textAlign: 'start' | 'center' | 'end';
    verticalAlign: 'start' | 'middle' | 'end';
    wrap?: boolean;
    labelColor: string;
    padding: number;
    showTextOutline?: boolean;
}
/**
 * Renders a rich text string as SVG given bounds and text properties.
 *
 * @public @react
 */
declare function RichTextSVG({ bounds, richText, fontSize, fontFamily, lineHeight, textAlign, verticalAlign, wrap, labelColor, padding, showTextOutline, }: RichTextSVGProps): react__default.JSX.Element;

/** @public */
declare function useEditablePlainText(shapeId: TLShapeId, type: ExtractShapeByProps<{
    text: string;
}>['type'], text?: string): {
    handleFocus: () => void;
    handleBlur: () => void;
    handleInputPointerDown: (e: react__default.PointerEvent) => void;
    handleDoubleClick: (e: Event | {
        nativeEvent: Event;
    }) => void;
    handlePaste: (e: ClipboardEvent | react__default.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isReadyForEditing: boolean;
    rInput: react__default.RefObject<HTMLTextAreaElement | null>;
    handleKeyDown: (e: KeyboardEvent) => void;
    handleChange: ({ plaintext }: {
        plaintext: string;
    }) => void;
    isEmpty: boolean;
};

/** @public */
declare function useEditableRichText(shapeId: TLShapeId, type: ExtractShapeByProps<{
    richText: TLRichText;
}>['type'], richText?: TLRichText): {
    handleFocus: () => void;
    handleBlur: () => void;
    handleInputPointerDown: (e: React.PointerEvent) => void;
    handleDoubleClick: (e: Event | {
        nativeEvent: Event;
    }) => void;
    handlePaste: (e: ClipboardEvent | React.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isReadyForEditing: boolean;
    rInput: react.RefObject<HTMLDivElement | null>;
    handleKeyDown: (e: KeyboardEvent) => void;
    handleChange: ({ richText }: {
        richText: TLRichText;
    }) => void;
    isEmpty: boolean | undefined;
};

/**
 * Options for {@link useImageOrVideoAsset}.
 *
 * @public
 */
interface UseImageOrVideoAssetOptions {
    /** The asset ID you want a URL for. */
    assetId: TLAssetId | null;
    /**
     * The shape the asset is being used for. We won't update the resolved URL while the shape is
     * off-screen.
     */
    shapeId?: TLShapeId;
    /**
     * The width at which the asset will be displayed, in shape-space pixels.
     */
    width: number;
}
/**
 * This is a handy helper hook that resolves an asset to an optimized URL for a given shape, or its
 * {@link @draw-editor/editor#Editor.createTemporaryAssetPreview | placeholder} if the asset is still
 * uploading. This is used in particular for high-resolution images when you want lower and higher
 * resolution depending on the size of the image on the canvas and the zoom level.
 *
 * For image scaling to work, you need to implement scaled URLs in
 * {@link @draw-editor/tlschema#TLAssetStore.resolve}.
 *
 * @public
 */
declare function useImageOrVideoAsset({ shapeId, assetId, width }: UseImageOrVideoAssetOptions): {
    asset: (TLImageAsset | TLVideoAsset) | null;
    url: string | null;
};

/** @public */
interface TextAreaProps {
    isEditing: boolean;
    text?: string;
    shapeId: TLShapeId;
    richText?: TLRichText;
    handleFocus(): void;
    handleBlur(): void;
    handleKeyDown(e: KeyboardEvent): void;
    handleChange(changeInfo: {
        plaintext?: string;
        richText?: TLRichText;
    }): void;
    handleInputPointerDown(e: react__default.PointerEvent<HTMLElement>): void;
    handleDoubleClick(e: any): any;
    handlePaste(e: ClipboardEvent | react__default.ClipboardEvent<HTMLTextAreaElement>): void;
    hasCustomTabBehavior?: boolean;
}
/**
 * N.B. In Development mode you need to ensure you're testing this without StrictMode on.
 * Otherwise it's not gonna work as expected on iOS.
 * Specifically, it means that the virtual keyboard won't pop open sometimes
 * (iOS starts flipping out when you render multiple times when trying to focus something) .
 */
/**
 * A rich text area that can be used for editing text with rich text formatting.
 * This component uses the TipTap editor under the hood.
 *
 * @public @react
 */
declare const RichTextArea: react__default.ForwardRefExoticComponent<TextAreaProps & react__default.RefAttributes<HTMLDivElement>>;

/**
 * A plain text area that can be used for basic editing text.
 *
 * @public @react
 */
declare const PlainTextArea: react__default.ForwardRefExoticComponent<TextAreaProps & react__default.RefAttributes<HTMLTextAreaElement>>;

/** @public */
type StyleValuesForUi<T> = readonly {
    readonly value: T;
    readonly icon: string | TLUiIconJsx;
}[];
/**
 * Returns the current list of color style items for the style panel,
 * derived from the theme's color palette. Only palette colors are included;
 * utility colors like `text`, `background`, etc. are excluded.
 *
 * Colors are ordered by their position in {@link @draw-editor/tlschema#DefaultColorStyle},
 * followed by any additional theme colors in their object key order.
 *
 * @public
 */
declare function getColorStyleItems(colors: TLThemeColors): StyleValuesForUi<string>;
/**
 * Returns the current list of font style items for the style panel,
 * derived from the theme's font palette.
 *
 * Fonts are ordered by their position in {@link @draw-editor/tlschema#DefaultFontStyle},
 * followed by any additional theme fonts in their object key order.
 *
 * @public
 */
declare function getFontStyleItems(theme: TLTheme): StyleValuesForUi<string>;

/** @public */
interface TLEditorAssetUrls {
    fonts?: {
        tldraw_mono?: string;
        tldraw_mono_italic?: string;
        tldraw_mono_bold?: string;
        tldraw_mono_italic_bold?: string;
        tldraw_serif?: string;
        tldraw_serif_italic?: string;
        tldraw_serif_bold?: string;
        tldraw_serif_italic_bold?: string;
        tldraw_sans?: string;
        tldraw_sans_italic?: string;
        tldraw_sans_bold?: string;
        tldraw_sans_italic_bold?: string;
        tldraw_draw?: string;
        tldraw_draw_italic?: string;
        tldraw_draw_bold?: string;
        tldraw_draw_italic_bold?: string;
        [key: string]: string | undefined;
    };
}
/** @public */
declare let defaultEditorAssetUrls: TLEditorAssetUrls;
/** @internal */
declare function setDefaultEditorAssetUrls(assetUrls: TLEditorAssetUrls): void;

/** @public */
interface TLUiAssetUrls extends TLEditorAssetUrls {
    icons: Record<TLUiIconType | Exclude<string, TLUiIconType>, string>;
    embedIcons: Partial<Record<(typeof DEFAULT_EMBED_DEFINITIONS)[number]["type"], string>>;
}
/** @public */
type TLUiAssetUrlOverrides = RecursivePartial<TLUiAssetUrls>;
/** @internal */
declare function setDefaultUiAssetUrls(urls: TLUiAssetUrls): void;

/** @public */
interface TLUiActionsMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare const DefaultActionsMenu: react.MemoExoticComponent<({ children, }: TLUiActionsMenuProps) => react.JSX.Element | undefined>;

/** @public */
interface TLUiContextMenuProps {
    children?: ReactNode;
    disabled?: boolean;
}
/** @public @react */
declare const DefaultContextMenu: react.MemoExoticComponent<({ children, disabled, }: TLUiContextMenuProps) => react.JSX.Element>;

/** @public */
interface TLUiHelperButtonsProps {
    children?: ReactNode;
}
/** @public @react */
declare function DefaultHelperButtons({ children }: TLUiHelperButtonsProps): react.JSX.Element;

/** @public */
interface TLUiHelpMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare const DefaultHelpMenu: react.MemoExoticComponent<({ children }: TLUiHelpMenuProps) => react.JSX.Element | null>;

/** @public */
interface TLUiDialogProps {
    onClose(): void;
}
/** @public */
interface TLUiDialog {
    id: string;
    onClose?(): void;
    component: ComponentType<TLUiDialogProps>;
    preventBackgroundClose?: boolean;
}
/** @public */
interface TLUiDialogsContextType {
    addDialog(dialog: Omit<TLUiDialog, 'id'> & {
        id?: string;
    }): string;
    removeDialog(id: string): string;
    clearDialogs(): void;
    dialogs: Atom<TLUiDialog[]>;
}
/** @public */
interface TLUiDialogsProviderProps {
    context?: string;
    overrides?(editor: Editor): TLUiDialogsContextType;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDialogsProvider({ context, children }: TLUiDialogsProviderProps): react.JSX.Element;
/** @public */
declare function useDialogs(): TLUiDialogsContextType;

/** @public */
type TLUiKeyboardShortcutsDialogProps = TLUiDialogProps & {
    children?: ReactNode;
};
/** @public @react */
declare const DefaultKeyboardShortcutsDialog: react.MemoExoticComponent<({ children, }: TLUiKeyboardShortcutsDialogProps) => react.JSX.Element>;

/** @public */
interface TLUiMainMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare const DefaultMainMenu: react.MemoExoticComponent<({ children }: TLUiMainMenuProps) => react.JSX.Element>;

/** @public */
interface TLUiQuickActionsProps {
    children?: ReactNode;
}
/** @public @react */
declare const DefaultQuickActions: react.MemoExoticComponent<({ children, }: TLUiQuickActionsProps) => react.JSX.Element>;

/** @public */
interface TLUiPeopleMenuAvatarProps {
    userId: TLUserId;
}
/** @public @react */
declare function DefaultPeopleMenuAvatar({ userId }: TLUiPeopleMenuAvatarProps): react.JSX.Element | null;

/** @public */
interface TLUiPeopleMenuFacePileProps {
    userIds: TLUserId[];
    userName: string;
    userColor: string;
}
/** @public @react */
declare function DefaultPeopleMenuFacePile({ userIds, userName, userColor, }: TLUiPeopleMenuFacePileProps): react.JSX.Element;

/** @public */
interface TLUiPeopleMenuItemProps {
    userId: TLUserId;
}
/** @public @react */
declare const DefaultPeopleMenuItem: react.NamedExoticComponent<TLUiPeopleMenuItemProps>;

/** @public */
interface TLUiStylePanelProps {
    isMobile?: boolean;
    styles?: ReadonlySharedStyleMap | null;
    children?: ReactNode;
}
/** @public @react */
declare const DefaultStylePanel: react.MemoExoticComponent<({ isMobile, styles, children, }: TLUiStylePanelProps) => react.JSX.Element | null>;

/** @public */
interface TLUiRichTextToolbarProps {
    children?: react__default.ReactNode;
}
/**
 * The default rich text toolbar.
 *
 * @public @react
 */
declare const DefaultRichTextToolbar: react__default.NamedExoticComponent<TLUiRichTextToolbarProps>;

/** @public */
interface TLUiZoomMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare const DefaultZoomMenu: react.MemoExoticComponent<({ children }: TLUiZoomMenuProps) => react.JSX.Element>;

/** @public */
interface TLUiComponents {
    ContextMenu?: ComponentType<TLUiContextMenuProps> | null;
    ActionsMenu?: ComponentType<TLUiActionsMenuProps> | null;
    HelpMenu?: ComponentType<TLUiHelpMenuProps> | null;
    ZoomMenu?: ComponentType<TLUiZoomMenuProps> | null;
    MainMenu?: ComponentType<TLUiMainMenuProps> | null;
    Minimap?: ComponentType | null;
    StylePanel?: ComponentType<TLUiStylePanelProps> | null;
    PageMenu?: ComponentType | null;
    NavigationPanel?: ComponentType | null;
    Toolbar?: ComponentType | null;
    RichTextToolbar?: ComponentType<TLUiRichTextToolbarProps> | null;
    ImageToolbar?: ComponentType | null;
    VideoToolbar?: ComponentType | null;
    KeyboardShortcutsDialog?: ComponentType<TLUiKeyboardShortcutsDialogProps> | null;
    QuickActions?: ComponentType<TLUiQuickActionsProps> | null;
    HelperButtons?: ComponentType<TLUiHelperButtonsProps> | null;
    DebugPanel?: ComponentType | null;
    DebugMenu?: ComponentType | null;
    MenuPanel?: ComponentType | null;
    TopPanel?: ComponentType | null;
    SharePanel?: ComponentType | null;
    CursorChatBubble?: ComponentType | null;
    Dialogs?: ComponentType | null;
    Toasts?: ComponentType | null;
    A11y?: ComponentType | null;
    FollowingIndicator?: ComponentType | null;
    PeopleMenu?: ComponentType | null;
    PeopleMenuAvatar?: ComponentType<TLUiPeopleMenuAvatarProps> | null;
    PeopleMenuItem?: ComponentType<TLUiPeopleMenuItemProps> | null;
    PeopleMenuFacePile?: ComponentType<TLUiPeopleMenuFacePileProps> | null;
    UserPresenceEditor?: ComponentType | null;
}
/** @public */
interface TLUiComponentsProviderProps {
    overrides?: TLUiComponents;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiComponentsProvider({ overrides, children, }: TLUiComponentsProviderProps): react.JSX.Element;
/** @public */
declare function useTldrawUiComponents(): TLUiComponents;

/** @public */
interface TLUiActionItem<TransationKey extends string = string, IconType extends string = string> {
    icon?: IconType | react.ReactElement;
    id: string;
    kbd?: string;
    label?: TransationKey | {
        [key: string]: TransationKey;
    };
    readonlyOk?: boolean;
    checkbox?: boolean;
    isRequiredA11yAction?: boolean;
    onSelect(source: TLUiEventSource): Promise<void> | void;
}
/** @public */
type TLUiActionsContextType = Record<string, TLUiActionItem>;
/** @public */
interface ActionsProviderProps {
    overrides?(editor: Editor, actions: TLUiActionsContextType, helpers: TLUiOverrideHelpers): TLUiActionsContextType;
    children: react.ReactNode;
}
/** @public */
declare function useActions(): TLUiActionsContextType;
/** @public */
declare function unwrapLabel(label?: TLUiActionItem['label'], menuType?: string): string | undefined;

/** @public */
interface TLUiToolItem<TranslationKey extends string = string, IconType extends string = string> {
    id: string;
    label: TranslationKey;
    shortcutsLabel?: TranslationKey;
    icon: IconType | TLUiIconJsx;
    onSelect(source: TLUiEventSource): void;
    onDragStart?(source: TLUiEventSource, info: TLPointerEventInfo): void;
    /**
     * The keyboard shortcut for this tool. This is a string that can be a single key,
     * or a combination of keys.
     * For example, `cmd+z` or `cmd+shift+z` or `cmd+u,ctrl+u`, or just `v` or `a`.
     * We have backwards compatibility with the old system, where we used to use
     * symbols to denote cmd/alt/shift, using `!` for shift, `$` for cmd, and `?` for alt.
     */
    kbd?: string;
    readonlyOk?: boolean;
    meta?: {
        [key: string]: any;
    };
}
/** @public */
type TLUiToolsContextType = Record<string, TLUiToolItem>;
/** @public */
interface TLUiToolsProviderProps {
    overrides?(editor: Editor, tools: TLUiToolsContextType, helpers: Partial<TLUiOverrideHelpers>): TLUiToolsContextType;
    children: react.ReactNode;
}
/** @public */
declare function useTools(): TLUiToolsContextType;
/**
 * Options for {@link onDragFromToolbarToCreateShape}.
 * @public
 */
interface OnDragFromToolbarToCreateShapesOpts {
    /**
     * Create the shape being dragged. You don't need to worry about positioning it, as it'll be
     * immediately updated with the correct position.
     */
    createShape(id: TLShapeId): void;
    /**
     * Called once the drag interaction has finished.
     */
    onDragEnd?(id: TLShapeId): void;
    /**
     * The id of the toolbar tool to keep highlighted while dragging. Defaults to the created shape's
     * type. Set this when the dragged shape's type differs from the tool it's dragged from — for
     * example, dragging a `draw` shape out from the select tool.
     */
    maskedToolId?: string;
}
/**
 * A helper method to use in {@link tldraw#TLUiToolItem.onDragStart} to create a shape by dragging it from
 * the toolbar.
 * @public
 */
declare function onDragFromToolbarToCreateShape(editor: Editor, info: TLPointerEventInfo, opts: OnDragFromToolbarToCreateShapesOpts): void;

/** @public */
declare function useDefaultHelpers(): {
    addToast: (toast: Omit<TLUiToast, "id"> & {
        id?: string;
    }) => string;
    removeToast: (id: TLUiToast["id"]) => string;
    clearToasts: () => void;
    addDialog: (dialog: Omit<TLUiDialog, "id"> & {
        id?: string;
    }) => string;
    removeDialog: (id: string) => string;
    clearDialogs: () => void;
    msg: (id?: Exclude<string, TLUiTranslationKey> | string) => string;
    isMobile: boolean;
    insertMedia: () => Promise<void>;
    replaceImage: () => Promise<void>;
    replaceVideo: () => Promise<void>;
    printSelectionOrPages: () => Promise<void>;
    cut: (source: TLUiEventSource) => Promise<void>;
    copy: (source: TLUiEventSource) => Promise<void>;
    paste: (data: DataTransfer | ClipboardItem[], source: TLUiEventSource, point?: _draw_editor_editor.VecLike) => Promise<void>;
    copyAs: (ids: _draw_editor_tlschema.TLShapeId[], format?: TLCopyType) => void;
    exportAs: (ids: _draw_editor_tlschema.TLShapeId[], opts?: {
        format?: _draw_editor_editor.TLExportType;
        name?: string;
        scale?: number;
    }) => void;
    getEmbedDefinition: (url: string) => TLEmbedResult;
};
/** @public */
type TLUiOverrideHelpers = ReturnType<typeof useDefaultHelpers>;
/** @public */
interface TLUiOverrides {
    actions?(editor: Editor, actions: TLUiActionsContextType, helpers: TLUiOverrideHelpers): TLUiActionsContextType;
    tools?(editor: Editor, tools: TLUiToolsContextType, helpers: TLUiOverrideHelpers): TLUiToolsContextType;
    translations?: TLUiTranslationProviderProps['overrides'];
}

/** @public */
interface TLUiContextProviderProps {
    /**
     * Urls for where to find fonts and other assets for the UI.
     */
    assetUrls?: RecursivePartial<TLUiAssetUrls>;
    /**
     * Overrides for the UI.
     */
    overrides?: TLUiOverrides | TLUiOverrides[];
    /**
     * Overrides for the UI components.
     */
    components?: TLUiComponents;
    /**
     * Callback for when an event occurs in the UI.
     */
    onUiEvent?: TLUiEventHandler;
    /**
     * Whether to always should the mobile breakpoints.
     */
    forceMobile?: boolean;
    /**
     * The component's children.
     */
    children?: ReactNode;
    /**
     * Supported mime types for media files.
     */
    mediaMimeTypes?: string[];
}
/** @public @react */
declare const TldrawUiContextProvider: react.NamedExoticComponent<TLUiContextProviderProps>;

/** @public */
interface TldrawUiProps extends TLUiContextProviderProps {
    /**
     * The component's children.
     */
    children?: ReactNode;
    /**
     * Whether to hide the user interface and only display the canvas.
     */
    hideUi?: boolean;
    /**
     * Overrides for the UI components.
     */
    components?: TLUiComponents;
    /**
     * Additional items to add to the debug menu (will be deprecated)
     */
    renderDebugMenuItems?(): react__default.ReactNode;
    /** Asset URL override. */
    assetUrls?: TLUiAssetUrlOverrides;
}
/**
 * @public
 * @react
 */
declare const TldrawUi: react__default.MemoExoticComponent<({ renderDebugMenuItems, children, hideUi, components, ...rest }: TldrawUiProps) => react__default.JSX.Element>;
/** @public @react */
declare function TldrawUiInFrontOfTheCanvas(): react__default.JSX.Element;

/**
 * Override the default react components used by the editor and UI. Set components to null to
 * disable them entirely.
 *
 * @example
 * ```tsx
 * import {Tldraw, TLComponents} from 'tldraw'
 *
 * const components: TLComponents = {
 *    Scribble: MyCustomScribble,
 * }
 *
 * export function MyApp() {
 *   return <Tldraw components={components} />
 * }
 * ```
 *
 *
 * @public
 */
interface TLComponents extends TLEditorComponents, TLUiComponents {
}
/** @public */
interface TldrawBaseProps extends TldrawUiProps, TldrawEditorBaseProps, TLExternalContentProps {
    /** Urls for custom assets.
     *
     * ⚠︎ Important! This must be memoized (with useMemo) or defined outside of any React component.
     */
    assetUrls?: TLUiAssetUrlOverrides;
    /** Overrides for tldraw's components.
     *
     * ⚠︎ Important! This must be memoized (with useMemo) or defined outside of any React component.
     */
    components?: TLComponents;
    /** Custom definitions for tldraw's embeds.
     *
     * ⚠︎ Important! This must be memoized (with useMemo) or defined outside of any React component.
     *
     * @deprecated Use `EmbedShapeUtil.configure({ embedDefinitions: embeds })` instead.
     */
    embeds?: TLEmbedDefinition[];
    /**
     * Text options for the editor.
     *
     * @deprecated Use `options.text` instead. This prop will be removed in a future release.
     */
    textOptions?: TLTextOptions;
    /**
     * The locale to use for the editor's UI. When set, this takes priority over
     * both the browser's language preferences (`navigator.languages`) and the
     * user's locale preference (e.g. via
     * `editor.user.updateUserPreferences({ locale: '...' })`), giving the
     * application explicit control over the displayed language.
     *
     * @example
     * ```tsx
     * <Tldraw locale="fr" />
     * ```
     */
    locale?: string;
}
/** @public */
type TldrawProps = TldrawBaseProps & TldrawEditorStoreProps;
/** @public @react */
declare function Tldraw(props: TldrawProps): react.JSX.Element;

/** @public */
interface TldrawImageProps extends TLImageExportOptions {
    /**
     * The snapshot to display.
     */
    snapshot: Partial<TLEditorSnapshot> | TLStoreSnapshot;
    /**
     * The image format to use. Defaults to 'svg'.
     */
    format?: 'svg' | 'png';
    /**
     * The page to display. Defaults to the first page.
     */
    pageId?: TLPageId;
    /**
     * Additional shape utils to use.
     */
    shapeUtils?: readonly TLAnyShapeUtilConstructor[];
    /**
     * Additional binding utils to use.
     */
    bindingUtils?: readonly TLAnyBindingUtilConstructor[];
    /**
     * The license key.
     */
    licenseKey?: string;
    /**
     * Asset URL overrides.
     */
    assetUrls?: TLUiAssetUrlOverrides;
    /**
     * The asset store to use for resolving the snapshot's assets, matching the `assets` prop on
     * {@link Tldraw}. Without one, assets that aren't stored inline (as data URLs) can't be
     * resolved and won't appear in the image.
     */
    assets?: TLAssetStore;
    /**
     * Options for the editor.
     */
    options?: Partial<TldrawOptions>;
    /**
     * Text options for the editor.
     *
     * @deprecated Use `options.text` instead. This prop will be removed in a future release.
     */
    textOptions?: TLTextOptions;
}
/**
 * A rendered SVG image of a Tldraw snapshot.
 *
 * @example
 * ```tsx
 * <TldrawImage
 * 	snapshot={snapshot}
 * 	pageId={pageId}
 * 	background={false}
 *  darkMode={true}
 *  bounds={new Box(0,0,600,400)}
 *  scale={1}
 * />
 * ```
 *
 * @public
 * @react
 */
declare const TldrawImage: react.MemoExoticComponent<(props: TldrawImageProps) => react.JSX.Element>;

/** @public */
declare function getHitShapeOnCanvasPointerDown(editor: Editor, hitLabels?: boolean): TLShape | undefined;

/** @public @react */
declare function DefaultActionsMenuContent(): react.JSX.Element;
/** @public @react */
declare function AlignMenuItems(): react.JSX.Element;
/** @public @react */
declare function DistributeMenuItems(): react.JSX.Element;
/** @public @react */
declare function StackMenuItems(): react.JSX.Element;
/** @public @react */
declare function ReorderMenuItems(): react.JSX.Element;
/** @public @react */
declare function ZoomOrRotateMenuItem(): react.JSX.Element;
/** @public @react */
declare function RotateCWMenuItem(): react.JSX.Element;
/** @public @react */
declare function GroupOrUngroupMenuItem(): react.JSX.Element;

/** @public @react */
declare function DefaultContextMenuContent(): react.JSX.Element;

/** @public */
interface TLUiDebugMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare function DefaultDebugMenu({ children }: TLUiDebugMenuProps): react.JSX.Element;

/** @public */
interface CustomDebugFlags {
    customDebugFlags?: Record<string, DebugFlag<boolean>>;
    customFeatureFlags?: Record<string, DebugFlag<boolean>>;
}
/** @public @react */
declare function DefaultDebugMenuContent({ customDebugFlags, customFeatureFlags, }: CustomDebugFlags): react__default.JSX.Element;
/** @public */
interface DebugFlagsProps {
    customDebugFlags?: Record<string, DebugFlag<boolean>> | undefined;
}
/** @public @react */
declare function DebugFlags(props: DebugFlagsProps): react__default.JSX.Element | null;
/** @public */
interface FeatureFlagsProps {
    customFeatureFlags?: Record<string, DebugFlag<boolean>> | undefined;
}
/** @public @react */
declare function FeatureFlags(props: FeatureFlagsProps): react__default.JSX.Element | null;
/** @public */
interface ExampleDialogProps {
    title?: string;
    body?: react__default.ReactNode;
    cancel?: string;
    confirm?: string;
    displayDontShowAgain?: boolean;
    maxWidth?: string;
    onCancel(): void;
    onContinue(): void;
}
/** @public @react */
declare function ExampleDialog({ title, body, cancel, confirm, displayDontShowAgain, maxWidth, onCancel, onContinue, }: ExampleDialogProps): react__default.JSX.Element;

/** @public @react */
declare const DefaultMenuPanel: react.MemoExoticComponent<() => react.JSX.Element | null>;

/** @public @react */
declare function DefaultHelperButtonsContent(): react.JSX.Element;

/** @public @react */
declare function DefaultHelpMenuContent(): react.JSX.Element;
/** @public @react */
declare function KeyboardShortcutsMenuItem(): react.JSX.Element | null;

/** @public @react */
declare function DefaultKeyboardShortcutsDialogContent(): react.JSX.Element;

/** @public @react */
declare function LanguageMenu(): react.JSX.Element | null;

/** @public @react */
declare function InputModeMenu(): react.JSX.Element;

/** @public @react */
declare function DefaultMainMenuContent(): react.JSX.Element;
/** @public @react */
declare function ExportFileContentSubMenu(): react.JSX.Element | null;
/** @public @react */
declare function EditSubmenu(): react.JSX.Element;
/** @public @react */
declare function MiscMenuGroup(): react.JSX.Element;
/** @public @react */
declare function LockGroup(): react.JSX.Element;
/** @public @react */
declare function UndoRedoGroup(): react.JSX.Element;
/** @public @react */
declare function ViewSubmenu(): react.JSX.Element;
/** @public @react */
declare function ExtrasGroup(): react.JSX.Element;
/** @public @react */
declare function PreferencesGroup(): react.JSX.Element;

/** @public @react */
declare function ToggleAutoSizeMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function EditLinkMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function DuplicateMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function GroupMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function UngroupMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function RemoveFrameMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function FitFrameToContentMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function ToggleLockMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function ToggleTransparentBgMenuItem(): react.JSX.Element;
/** @public @react */
declare function UnlockAllMenuItem(): react.JSX.Element;
/** @public @react */
declare function ZoomTo100MenuItem(): react.JSX.Element;
/** @public @react */
declare function ZoomToFitMenuItem(): react.JSX.Element;
/** @public @react */
declare function ZoomToSelectionMenuItem(): react.JSX.Element;
/** @public @react */
declare function ClipboardMenuGroup(): react.JSX.Element;
/** @public @react */
declare function CopyAsMenuGroup(): react.JSX.Element | null;
/** @public @react */
declare function ExportAsMenuGroup(): react.JSX.Element | null;
/** @public @react */
declare function CutMenuItem(): react.JSX.Element;
/** @public @react */
declare function CopyMenuItem(): react.JSX.Element;
/** @public @react */
declare function PasteMenuItem(): react.JSX.Element;
/** @public @react */
declare function ConversionsMenuGroup(): react.JSX.Element | null;
/** @public @react */
declare function SelectAllMenuItem(): react.JSX.Element;
/** @public @react */
declare function DeleteMenuItem(): react.JSX.Element;
/** @public @react */
declare function EditMenuSubmenu(): react.JSX.Element | null;
/** @public @react */
declare function ArrangeMenuSubmenu(): react.JSX.Element | null;
/** @public @react */
declare function ReorderMenuSubmenu(): react.JSX.Element | null;
/** @public @react */
declare function MoveToPageMenu(): react.JSX.Element | null;
/** @public @react */
declare function ConvertToBookmarkMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function ConvertToEmbedMenuItem(): react.JSX.Element | null;
/** @public @react */
declare function ToggleSnapModeItem(): react.JSX.Element;
/** @public @react */
declare function ToggleToolLockItem(): react.JSX.Element;
/** @public @react */
declare function ToggleGridItem(): react.JSX.Element;
/** @public @react */
declare function ToggleWrapModeItem(): react.JSX.Element;
/** @public @react */
declare function ToggleFocusModeItem(): react.JSX.Element;
/** @public @react */
declare function ToggleEdgeScrollingItem(): react.JSX.Element;
/** @public @react */
declare function ToggleInvertZoomItem(): react.JSX.Element;
/** @public @react */
declare function ToggleReduceMotionItem(): react.JSX.Element;
/** @public @react */
declare function ToggleKeyboardShortcutsItem(): react.JSX.Element;
/** @public @react */
declare function ToggleEnhancedA11yModeItem(): react.JSX.Element;
/** @public @react */
declare function ToggleDebugModeItem(): react.JSX.Element;
/** @public @react */
declare function ToggleDynamicSizeModeItem(): react.JSX.Element;
/** @public @react */
declare function TogglePasteAtCursorItem(): react.JSX.Element;
/** @public @react */
declare function PrintItem(): react.JSX.Element;
/** @public @react */
declare function CursorChatItem(): react.JSX.Element | null;

/** @public @react */
declare function DefaultMinimap(): react.JSX.Element;

/** @public @react */
declare function MobileStylePanel(): react.JSX.Element | null;

/** @public @react */
declare const DefaultNavigationPanel: react.MemoExoticComponent<() => react.JSX.Element | null>;

/** @public @react */
declare function OfflineIndicator(): react.JSX.Element;

/** @public @react */
declare const DefaultPageMenu: react.MemoExoticComponent<() => react.JSX.Element>;

/** @public */
interface PageItemInputProps {
    name: string;
    id: TLPageId;
    isCurrentPage: boolean;
    onCancel(): void;
    onComplete?(): void;
}
/** @public @react */
declare const PageItemInput: ({ name, id, isCurrentPage, onCancel, onComplete, }: PageItemInputProps) => react.JSX.Element;

/** @public */
interface PageItemSubmenuProps {
    index: number;
    item: {
        id: string;
        name: string;
    };
    listSize: number;
    onRename?(): void;
}
/** @public */
declare const PageItemSubmenu: react.NamedExoticComponent<PageItemSubmenuProps>;

/** @public */
interface TLUiButtonProps extends react.HTMLAttributes<HTMLButtonElement> {
    disabled?: boolean;
    isActive?: boolean;
    type: 'normal' | 'primary' | 'danger' | 'low' | 'icon' | 'tool' | 'menu' | 'help';
    htmlButtonType?: 'button' | 'submit' | 'reset';
    tooltip?: string;
}
/** @public @react */
declare const TldrawUiButton: react.ForwardRefExoticComponent<TLUiButtonProps & react.RefAttributes<HTMLButtonElement>>;

/** @public */
interface TLUiButtonCheckProps {
    checked: boolean;
}
/** @public @react */
declare function TldrawUiButtonCheck({ checked }: TLUiButtonCheckProps): react.JSX.Element;

/** @public */
interface TLUiButtonIconProps {
    icon: string | TLUiIconJsx;
    small?: boolean;
    invertIcon?: boolean;
}
/** @public @react */
declare function TldrawUiButtonIcon({ icon, small, invertIcon }: TLUiButtonIconProps): react.JSX.Element;

/** @public */
interface TLUiButtonLabelProps {
    children?: ReactNode;
}
/** @public @react */
declare function TldrawUiButtonLabel({ children }: TLUiButtonLabelProps): react.JSX.Element;

/** @public */
type TLUiMenuContextType = 'menu' | 'small-icons' | 'context-menu' | 'icons' | 'keyboard-shortcuts' | 'helper-buttons' | 'toolbar' | 'toolbar-overflow';
/** @public */
interface TLUiMenuContextProviderProps {
    type: TLUiMenuContextType;
    sourceId: TLUiEventSource;
    children: React.ReactNode;
}
/** @public @react */
declare function TldrawUiMenuContextProvider({ type, sourceId, children, }: TLUiMenuContextProviderProps): react.JSX.Element;

/** @public */
interface TLUiMenuGroupProps<TranslationKey extends string = string> {
    id: string;
    /**
     * The label to display on the item. If it's a string, it will be translated. If it's an object, the keys will be used as the language keys and the values will be translated.
     */
    label?: TranslationKey | {
        [key: string]: TranslationKey;
    };
    className?: string;
    children?: ReactNode;
}
/** @public @react */
declare function TldrawUiMenuGroup({ id, label, className, children }: TLUiMenuGroupProps): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | react.ReactPortal | react.ReactElement<unknown, string | react.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | react.JSX.Element | null | undefined;

/** @public */
interface TLUiMenuSubmenuProps<Translation extends string = string> {
    id: string;
    label?: Translation | {
        [key: string]: Translation;
    };
    disabled?: boolean;
    children: ReactNode;
    size?: 'tiny' | 'small' | 'medium' | 'wide';
}
/** @public @react */
declare function TldrawUiMenuSubmenu<Translation extends string = string>({ id, disabled, label, size, children, }: TLUiMenuSubmenuProps<Translation>): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | react.ReactPortal | react.ReactElement<unknown, string | react.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | react.JSX.Element | null | undefined;

/** @public */
interface TLUiContextualToolbarProps {
    children?: react__default.ReactNode;
    className?: string;
    isMousingDown?: boolean;
    getSelectionBounds(): Box | undefined;
    changeOnlyWhenYChanges?: boolean;
    label: string;
}
/**
 * A generic floating toolbar that can be used for things
 * like rich text editing, image toolbars, etc.
 *
 * @public @react
 */
declare function TldrawUiContextualToolbar({ children, className, isMousingDown, getSelectionBounds, changeOnlyWhenYChanges, label, }: TLUiContextualToolbarProps): react__default.JSX.Element;

/** @public */
interface TLUiDialogHeaderProps {
    className?: string;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDialogHeader({ className, children }: TLUiDialogHeaderProps): react.JSX.Element;
/** @public */
interface TLUiDialogTitleProps {
    className?: string;
    children: ReactNode;
    style?: CSSProperties;
}
/** @public @react */
declare function TldrawUiDialogTitle({ className, children, style }: TLUiDialogTitleProps): react.JSX.Element;
/** @public @react */
declare function TldrawUiDialogCloseButton(): react.JSX.Element;
/** @public */
interface TLUiDialogBodyProps {
    className?: string;
    children: ReactNode;
    style?: CSSProperties;
}
/** @public @react */
declare function TldrawUiDialogBody({ className, children, style }: TLUiDialogBodyProps): react.JSX.Element;
/** @public */
interface TLUiDialogFooterProps {
    className?: string;
    children?: ReactNode;
}
/** @public @react */
declare function TldrawUiDialogFooter({ className, children }: TLUiDialogFooterProps): react.JSX.Element;

/** @public */
interface TLUiDropdownMenuRootProps {
    id: string;
    children: ReactNode;
    modal?: boolean;
    debugOpen?: boolean;
}
/** @public @react */
declare function TldrawUiDropdownMenuRoot({ id, children, modal, debugOpen, }: TLUiDropdownMenuRootProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuTriggerProps {
    children?: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuTrigger({ children, ...rest }: TLUiDropdownMenuTriggerProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuContentProps {
    id?: string;
    className?: string;
    side?: 'bottom' | 'top' | 'right' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuContent({ className, side, align, sideOffset, alignOffset, collisionPadding, children, }: TLUiDropdownMenuContentProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuSubProps {
    id: string;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuSub({ id, children }: TLUiDropdownMenuSubProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuSubTriggerProps {
    label: string;
    id?: string;
    title?: string;
    disabled?: boolean;
}
/** @public @react */
declare function TldrawUiDropdownMenuSubTrigger({ id, label, title, disabled, }: TLUiDropdownMenuSubTriggerProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuSubContentProps {
    id?: string;
    alignOffset?: number;
    sideOffset?: number;
    size?: 'tiny' | 'small' | 'medium' | 'wide';
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuSubContent({ id, alignOffset, sideOffset, size, children, }: TLUiDropdownMenuSubContentProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuGroupProps {
    children: ReactNode;
    className?: string;
}
/** @public @react */
declare function TldrawUiDropdownMenuGroup({ className, children }: TLUiDropdownMenuGroupProps): react.JSX.Element;
/** @public @react */
declare function TldrawUiDropdownMenuIndicator(): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuItemProps {
    noClose?: boolean;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuItem({ noClose, children }: TLUiDropdownMenuItemProps): react.JSX.Element;
/** @public */
interface TLUiDropdownMenuCheckboxItemProps {
    checked?: boolean;
    onSelect?(e: Event): void;
    disabled?: boolean;
    title: string;
    children: ReactNode;
}
/** @public @react */
declare function TldrawUiDropdownMenuCheckboxItem({ children, onSelect, ...rest }: TLUiDropdownMenuCheckboxItemProps): react.JSX.Element;

/** @public */
interface TLUiInputProps {
    disabled?: boolean;
    label?: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    icon?: TLUiIconType | Exclude<string, TLUiIconType>;
    iconLeft?: TLUiIconType | Exclude<string, TLUiIconType>;
    iconLabel?: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    autoFocus?: boolean;
    autoSelect?: boolean;
    children?: react.ReactNode;
    defaultValue?: string;
    /** Maximum number of characters the input will accept. */
    maxLength?: number;
    placeholder?: string;
    onComplete?(value: string): void;
    onValueChange?(value: string): void;
    onCancel?(value: string): void;
    onBlur?(value: string): void;
    onFocus?(): void;
    className?: string;
    /**
     * Usually on iOS when you focus an input, the browser will adjust the viewport to bring the input
     * into view. Sometimes this doesn't work properly though - for example, if the input is newly
     * created, iOS seems to have a hard time adjusting the viewport for it. This prop allows you to
     * opt-in to some extra code to manually bring the input into view when the visual viewport of the
     * browser changes, but we don't want to use it everywhere because generally the native behavior
     * looks nicer in scenarios where it's sufficient.
     */
    shouldManuallyMaintainScrollPositionWhenFocused?: boolean;
    value?: string;
    'data-testid'?: string;
    'aria-label'?: string;
}
/** @public @react */
declare const TldrawUiInput: react.ForwardRefExoticComponent<TLUiInputProps & react.RefAttributes<HTMLInputElement>>;

/** @public */
interface TLUiKbdProps {
    children: string;
    visibleOnMobileLayout?: boolean;
}
/** @public @react */
declare function TldrawUiKbd({ children, visibleOnMobileLayout }: TLUiKbdProps): react.JSX.Element | null;

/** @public */
interface TLUiPopoverProps {
    id: string;
    open?: boolean;
    children: react__default.ReactNode;
    onOpenChange?(isOpen: boolean): void;
    className?: string;
}
/** @public @react */
declare function TldrawUiPopover({ id, children, onOpenChange, open, className }: TLUiPopoverProps): react__default.JSX.Element;
/** @public */
interface TLUiPopoverTriggerProps {
    children?: react__default.ReactNode;
}
/** @public @react */
declare function TldrawUiPopoverTrigger({ children }: TLUiPopoverTriggerProps): react__default.JSX.Element;
/** @public */
interface TLUiPopoverContentProps {
    children: react__default.ReactNode;
    side: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    alignOffset?: number;
    sideOffset?: number;
    /**
     * Minimum distance to keep between the popover and the viewport edge before it
     * shifts to stay in view. Defaults to Radix's `0`.
     */
    collisionPadding?: number;
    disableEscapeKeyDown?: boolean;
    autoFocusFirstButton?: boolean;
}
/** @public @react */
declare function TldrawUiPopoverContent({ side, children, align, sideOffset, alignOffset, collisionPadding, disableEscapeKeyDown, autoFocusFirstButton, }: TLUiPopoverContentProps): react__default.JSX.Element;

/** @public */
interface TLUiSelectProps {
    id: string;
    value: string;
    onValueChange(value: string): void;
    onOpenChange?(isOpen: boolean): void;
    disabled?: boolean;
    className?: string;
    children: react.ReactNode;
    'data-testid'?: string;
    'aria-label'?: string;
}
/**
 * A select dropdown component.
 *
 * @example
 * ```tsx
 * <TldrawUiSelect id="my-select" value={value} onValueChange={setValue}>
 *   <TldrawUiSelectTrigger>
 *     <TldrawUiSelectValue placeholder="Select..." />
 *   </TldrawUiSelectTrigger>
 *   <TldrawUiSelectContent>
 *     <TldrawUiSelectItem value="one" label="One" />
 *     <TldrawUiSelectItem value="two" label="Two" />
 *   </TldrawUiSelectContent>
 * </TldrawUiSelect>
 * ```
 *
 * @public
 * @react
 */
declare function TldrawUiSelect({ id, value, onValueChange, onOpenChange, disabled, className, children, 'data-testid': dataTestId, 'aria-label': ariaLabel, }: TLUiSelectProps): react.JSX.Element;
/** @public */
interface TLUiSelectTriggerProps {
    children: react.ReactNode;
    className?: string;
}
/**
 * The trigger button for the select dropdown.
 *
 * @public
 * @react
 */
declare const TldrawUiSelectTrigger: react.ForwardRefExoticComponent<TLUiSelectTriggerProps & react.RefAttributes<HTMLButtonElement>>;
/** @public */
interface TLUiSelectValueProps {
    placeholder?: string;
    icon?: TLUiIconType | Exclude<string, TLUiIconType>;
    children?: react.ReactNode;
}
/**
 * Displays the currently selected value in the trigger.
 *
 * @public
 * @react
 */
declare function TldrawUiSelectValue({ placeholder, icon, children }: TLUiSelectValueProps): react.JSX.Element;
/** @public */
interface TLUiSelectContentProps {
    children: react.ReactNode;
    side?: 'top' | 'bottom';
    align?: 'start' | 'center' | 'end';
    className?: string;
}
/**
 * The dropdown content container for select items.
 *
 * @public
 * @react
 */
declare function TldrawUiSelectContent({ children, side, align, className, }: TLUiSelectContentProps): react.JSX.Element;
/** @public */
interface TLUiSelectItemProps {
    value: string;
    label: string;
    icon?: TLUiIconType | Exclude<string, TLUiIconType>;
    disabled?: boolean;
    className?: string;
}
/**
 * An item in the select dropdown. Styled to match TldrawUiMenuCheckboxItem.
 *
 * @public
 * @react
 */
declare function TldrawUiSelectItem({ value, label, icon, disabled, className, }: TLUiSelectItemProps): react.JSX.Element;

/** @public */
interface TLUiSliderProps {
    min?: number;
    steps: number;
    value: number | null;
    label: string;
    title: string;
    onValueChange(value: number): void;
    onHistoryMark?(id: string): void;
    'data-testid'?: string;
    ariaValueModifier?: number;
}
/** @public @react */
declare const TldrawUiSlider: react__default.ForwardRefExoticComponent<TLUiSliderProps & react__default.RefAttributes<HTMLDivElement>>;

/** @public */
interface TLUiToolbarProps extends react__default.HTMLAttributes<HTMLDivElement> {
    children?: react__default.ReactNode;
    className?: string;
    dir?: 'ltr' | 'rtl';
    label: string;
    orientation?: 'horizontal' | 'vertical' | 'grid';
    tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
}
/** @public @react */
declare const TldrawUiToolbar: react__default.ForwardRefExoticComponent<TLUiToolbarProps & react__default.RefAttributes<HTMLDivElement>>;
/** @public */
interface TLUiToolbarButtonProps extends react__default.HTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
    children?: react__default.ReactNode;
    className?: string;
    disabled?: boolean;
    isActive?: boolean;
    type: 'icon' | 'tool' | 'menu';
    tooltip?: string;
}
/** @public @react */
declare const TldrawUiToolbarButton: react__default.ForwardRefExoticComponent<TLUiToolbarButtonProps & react__default.RefAttributes<HTMLButtonElement>>;
/** @public */
interface TLUiToolbarToggleGroupProps extends react__default.HTMLAttributes<HTMLDivElement> {
    children?: react__default.ReactNode;
    className?: string;
    dir?: 'ltr' | 'rtl';
    value: any;
    defaultValue?: any;
    type: 'single' | 'multiple';
    asChild?: boolean;
}
/** @public @react */
declare function TldrawUiToolbarToggleGroup({ children, className, type, asChild, ...props }: TLUiToolbarToggleGroupProps): react__default.JSX.Element;
/** @public */
interface TLUiToolbarToggleItemProps extends react__default.HTMLAttributes<HTMLButtonElement> {
    children?: react__default.ReactNode;
    className?: string;
    type: 'icon' | 'tool';
    value: string;
    tooltip?: react__default.ReactNode;
}
/** @public @react */
declare function TldrawUiToolbarToggleItem({ children, className, type, value, tooltip, ...props }: TLUiToolbarToggleItemProps): react__default.JSX.Element;

/** @public */
interface TldrawUiTooltipProps {
    children: react__default.ReactNode;
    content?: string | react__default.ReactNode;
    side?: 'top' | 'right' | 'bottom' | 'left';
    sideOffset?: number;
    disabled?: boolean;
    showOnMobile?: boolean;
    delayDuration?: number;
}
/** @public */
declare function hideAllTooltips(): void;
/** @public */
interface TldrawUiTooltipProviderProps {
    children: react__default.ReactNode;
}
/** @public @react */
declare function TldrawUiTooltipProvider({ children }: TldrawUiTooltipProviderProps): react__default.JSX.Element;
/** @public @react */
declare const TldrawUiTooltip: react__default.ForwardRefExoticComponent<TldrawUiTooltipProps & react__default.RefAttributes<HTMLButtonElement>>;

/** @public @react */
declare function DefaultQuickActionsContent(): react.JSX.Element | undefined;

/** @public */
interface DefaultPeopleMenuProps {
    children?: ReactNode;
}
/** @public @react */
declare function DefaultPeopleMenu({ children }: DefaultPeopleMenuProps): react.JSX.Element | null;

/** @public */
interface DefaultPeopleMenuContentProps {
    userIds: TLUserId[];
}
/** @public @react */
declare function DefaultPeopleMenuContent({ userIds }: DefaultPeopleMenuContentProps): react.JSX.Element;

/** @public @react */
declare function DefaultSharePanel(): react.JSX.Element | null;

/** @public @react */
declare function DefaultUserPresenceEditor(): react.JSX.Element;

/** @internal */
declare function Spinner(props: react__default.SVGProps<SVGSVGElement>): react__default.JSX.Element;

/** @public @react */
declare function DefaultStylePanelContent(): react__default.JSX.Element;
/** @public */
interface StylePanelSectionProps {
    children: react__default.ReactNode;
}
/** @public @react */
declare function StylePanelSection({ children }: StylePanelSectionProps): react__default.JSX.Element;
/** @public @react */
declare function StylePanelColorPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelOpacityPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelFillPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelDashPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelSizePicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelFontPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelTextAlignPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelLabelAlignPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelGeoShapePicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelArrowKindPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelArrowheadPicker(): react__default.JSX.Element | null;
/** @public @react */
declare function StylePanelSplinePicker(): react__default.JSX.Element | null;

/** @public */
interface StylePanelButtonPickerProps<T extends string> {
    title: string;
    uiType: string;
    style: StyleProp<T>;
    value: SharedStyle<T>;
    items: StyleValuesForUi<T>;
    onValueChange?(style: StyleProp<T>, value: T): void;
    onHistoryMark?(id: string): void;
}
/** @public @react */
declare const StylePanelButtonPicker: <T extends string>(props: StylePanelButtonPickerProps<T>) => React.JSX.Element;
/** @public @react*/
declare const StylePanelButtonPickerInline: <T extends string>(props: StylePanelButtonPickerProps<T>) => React.JSX.Element;

/** @public */
interface StylePanelContext {
    styles: ReadonlySharedStyleMap;
    enhancedA11yMode: boolean;
    onHistoryMark(id: string): void;
    onValueChange<T>(style: StyleProp<T>, value: T): void;
    onOpacityChange(opacity: number): void;
}
/** @public */
interface StylePanelContextProviderProps {
    children: React.ReactNode;
    styles: ReadonlySharedStyleMap;
}
/** @public @react */
declare function StylePanelContextProvider({ children, styles }: StylePanelContextProviderProps): react.JSX.Element;
/** @public */
declare function useStylePanelContext(): StylePanelContext;

/** @public */
interface StylePanelDoubleDropdownPickerProps<T extends string> {
    uiTypeA: string;
    uiTypeB: string;
    label: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    labelA: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    labelB: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    itemsA: StyleValuesForUi<T>;
    itemsB: StyleValuesForUi<T>;
    styleA: StyleProp<T>;
    styleB: StyleProp<T>;
    valueA: SharedStyle<T>;
    valueB: SharedStyle<T>;
    onValueChange?(style: StyleProp<T>, value: T): void;
}
/** @public @react */
declare const StylePanelDoubleDropdownPicker: <T extends string>(props: StylePanelDoubleDropdownPickerProps<T>) => react.JSX.Element;
/** @public @react */
declare const StylePanelDoubleDropdownPickerInline: <T extends string>(props: StylePanelDoubleDropdownPickerProps<T>) => react.JSX.Element;

/** @public */
interface StylePanelDropdownPickerProps<T extends string> {
    id: string;
    label?: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    uiType: string;
    stylePanelType: string;
    style: StyleProp<T>;
    value: SharedStyle<T>;
    items: StyleValuesForUi<T>;
    type: 'icon' | 'tool' | 'menu';
    onValueChange?(style: StyleProp<T>, value: T): void;
    /** Override the test ID prefix. Defaults to uiType. */
    testIdType?: string;
    /**
     * Distance to push the popover left of the trigger so it lands flush with the style panel.
     * Defaults to the standard popover gap so standalone dropdowns don't sit flush against the panel.
     */
    sideOffset?: number;
    /** Is the dropdown an overflow of a different radio group? If so, show active when the group's active item is inside of the dropdown.*/
    isOverflow?: boolean;
}
/** @public @react */
declare const StylePanelDropdownPicker: <T extends string>(props: StylePanelDropdownPickerProps<T>) => react.JSX.Element;
/** @public @react */
declare const StylePanelDropdownPickerInline: <T extends string>(props: StylePanelDropdownPickerProps<T>) => react.JSX.Element;

/** @public */
interface StylePanelSubheadingProps {
    children: React.ReactNode;
}
/** @public @react */
declare function StylePanelSubheading({ children }: StylePanelSubheadingProps): react.JSX.Element;

/** @public */
interface TLUiImageToolbarProps {
    children?: React.ReactNode;
}
/** @public @react */
declare function DefaultImageToolbar({ children }: TLUiImageToolbarProps): react.JSX.Element | null;

/** @public */
interface DefaultImageToolbarContentProps {
    imageShapeId: TLImageShape['id'];
    isManipulating: boolean;
    onEditAltTextStart(): void;
    onManipulatingStart(): void;
    onManipulatingEnd(): void;
}
/** @public @react */
declare const DefaultImageToolbarContent: react.NamedExoticComponent<DefaultImageToolbarContentProps>;

/** @public */
interface DefaultRichTextToolbarContentProps {
    onEditLinkStart?(): void;
    textEditor: TiptapEditor;
}
/**
 * Rich text toolbar items that have the basics.
 *
 * @public @react
 */
declare function DefaultRichTextToolbarContent({ textEditor, onEditLinkStart, }: DefaultRichTextToolbarContentProps): react.JSX.Element[];

/** @public */
interface DefaultToolbarProps {
    children?: ReactNode;
    orientation?: 'horizontal' | 'vertical';
    minItems?: number;
    minSizePx?: number;
    maxItems?: number;
    maxSizePx?: number;
}
/**
 * The default toolbar for the editor. `children` defaults to the `DefaultToolbarContent` component.
 * Depending on the screen size, the children will overflow into a drop-down menu, with the most
 * recently active item from the overflow being shown in the main toolbar.
 *
 * @public
 * @react
 */
declare const DefaultToolbar: react.MemoExoticComponent<({ children, orientation, minItems, minSizePx, maxItems, maxSizePx, }: DefaultToolbarProps) => react.JSX.Element>;

/** @public @react */
declare function DefaultToolbarContent(): react.JSX.Element;
/** @public */
declare function useIsToolSelected(tool: TLUiToolItem | undefined): boolean;
/** @public */
interface ToolbarItemProps {
    tool: string;
}
/** @public @react */
declare function ToolbarItem({ tool }: ToolbarItemProps): react.JSX.Element;
/** @public @react */
declare function SelectToolbarItem(): react.JSX.Element;
/** @public @react */
declare function HandToolbarItem(): react.JSX.Element;
/** @public @react */
declare function DrawToolbarItem(): react.JSX.Element;
/** @public @react */
declare function EraserToolbarItem(): react.JSX.Element;
/**
 * Renders the comment tool if it has been registered (e.g. via `@draw-editor/commenting`) and commenting
 * is licensed. Renders nothing otherwise, so it's safe to include in the default toolbar for every
 * editor.
 *
 * @public @react
 */
declare function CommentToolbarItem(): react.JSX.Element | null;
/** @public @react */
declare function ArrowToolbarItem(): react.JSX.Element;
/** @public @react */
declare function TextToolbarItem(): react.JSX.Element;
/** @public @react */
declare function NoteToolbarItem(): react.JSX.Element;
/** @public @react */
declare function AssetToolbarItem(): react.JSX.Element;
/** @public @react */
declare function RectangleToolbarItem(): react.JSX.Element;
/** @public @react */
declare function EllipseToolbarItem(): react.JSX.Element;
/** @public @react */
declare function DiamondToolbarItem(): react.JSX.Element;
/** @public @react */
declare function TriangleToolbarItem(): react.JSX.Element;
/** @public @react */
declare function TrapezoidToolbarItem(): react.JSX.Element;
/** @public @react */
declare function RhombusToolbarItem(): react.JSX.Element;
/** @public @react */
declare function HeartToolbarItem(): react.JSX.Element;
/** @public @react */
declare function HexagonToolbarItem(): react.JSX.Element;
/** @public @react */
declare function CloudToolbarItem(): react.JSX.Element;
/** @public @react */
declare function StarToolbarItem(): react.JSX.Element;
/** @public @react */
declare function OvalToolbarItem(): react.JSX.Element;
/** @public @react */
declare function XBoxToolbarItem(): react.JSX.Element;
/** @public @react */
declare function CheckBoxToolbarItem(): react.JSX.Element;
/** @public @react */
declare function ArrowLeftToolbarItem(): react.JSX.Element;
/** @public @react */
declare function ArrowUpToolbarItem(): react.JSX.Element;
/** @public @react */
declare function ArrowDownToolbarItem(): react.JSX.Element;
/** @public @react */
declare function ArrowRightToolbarItem(): react.JSX.Element;
/** @public @react */
declare function LineToolbarItem(): react.JSX.Element;
/** @public @react */
declare function HighlightToolbarItem(): react.JSX.Element;
/** @public @react */
declare function FrameToolbarItem(): react.JSX.Element;
/** @public @react */
declare function LaserToolbarItem(): react.JSX.Element;

/** @public */
interface TLUiVideoToolbarProps {
    children?: React.ReactNode;
}
/** @public @react */
declare const DefaultVideoToolbar: react.NamedExoticComponent<TLUiVideoToolbarProps>;

/** @public */
interface DefaultVideoToolbarContentProps {
    videoShapeId: TLVideoShape['id'];
    onEditAltTextStart(): void;
}
/** @public @react */
declare const DefaultVideoToolbarContent: react.NamedExoticComponent<DefaultVideoToolbarContentProps>;

/** @public */
interface OverflowingToolbarProps {
    children: React.ReactNode;
    orientation: 'horizontal' | 'vertical';
    sizingParentClassName: string;
    minItems: number;
    minSizePx: number;
    maxItems: number;
    maxSizePx: number;
}
/** @public @react */
declare function OverflowingToolbar({ children, orientation, sizingParentClassName, minItems, minSizePx, maxItems, maxSizePx, }: OverflowingToolbarProps): react.JSX.Element;

/** @public */
interface ToggleToolLockedButtonProps {
    activeToolId?: string;
}
/** @public @react */
declare function ToggleToolLockedButton({ activeToolId }: ToggleToolLockedButtonProps): react.JSX.Element | null;

/** @public */
interface CenteredTopPanelContainerProps {
    children?: ReactNode;
    maxWidth?: number;
    ignoreRightWidth?: number;
    stylePanelWidth?: number;
    marginBetweenZones?: number;
    squeezeAmount?: number;
}
/** @public @react */
declare function CenteredTopPanelContainer({ maxWidth, ignoreRightWidth, stylePanelWidth, marginBetweenZones, squeezeAmount, children, }: CenteredTopPanelContainerProps): react.JSX.Element;

/** @public @react */
declare function DefaultZoomMenuContent(): react.JSX.Element;

/** @public */
declare const PORTRAIT_BREAKPOINT: {
    readonly ZERO: 0;
    readonly MOBILE_XXS: 1;
    readonly MOBILE_XS: 2;
    readonly MOBILE_SM: 3;
    readonly MOBILE: 4;
    readonly TABLET_SM: 5;
    readonly TABLET: 6;
    readonly DESKTOP: 7;
};
/** @public */
type PORTRAIT_BREAKPOINT = (typeof PORTRAIT_BREAKPOINT)[keyof typeof PORTRAIT_BREAKPOINT];
/** @public */
declare namespace PORTRAIT_BREAKPOINT {
    type ZERO = typeof PORTRAIT_BREAKPOINT.ZERO;
    type MOBILE_XXS = typeof PORTRAIT_BREAKPOINT.MOBILE_XXS;
    type MOBILE_XS = typeof PORTRAIT_BREAKPOINT.MOBILE_XS;
    type MOBILE_SM = typeof PORTRAIT_BREAKPOINT.MOBILE_SM;
    type MOBILE = typeof PORTRAIT_BREAKPOINT.MOBILE;
    type TABLET_SM = typeof PORTRAIT_BREAKPOINT.TABLET_SM;
    type TABLET = typeof PORTRAIT_BREAKPOINT.TABLET;
    type DESKTOP = typeof PORTRAIT_BREAKPOINT.DESKTOP;
}

/** @public */
type A11yPriority = 'polite' | 'assertive';
/** @public */
interface TLUiA11y {
    msg: string | undefined;
    priority?: A11yPriority;
}
/** @public */
interface TLUiA11yContextType {
    announce(msg: TLUiA11y): void;
    currentMsg: Atom<TLUiA11y>;
}
/** @public */
interface A11yProviderProps {
    children: React.ReactNode;
}
/** @public @react */
declare function TldrawUiA11yProvider({ children }: A11yProviderProps): react.JSX.Element;
/** @public */
declare function useA11y(): TLUiA11yContextType;

/** @public */
interface AssetUrlsProviderProps {
    assetUrls: TLUiAssetUrls;
    children: React.ReactNode;
}
/**
 * Provides asset URLs (icons, fonts, translations, embed icons) to the editor's UI.
 * Required when using `TldrawUiTranslationProvider` without `TldrawUiContextProvider`.
 *
 * @public @react
 */
declare function AssetUrlsProvider({ assetUrls, children }: AssetUrlsProviderProps): react.JSX.Element;
/** @public */
declare function useAssetUrls(): TLUiAssetUrls;

/** @public */
interface BreakPointProviderProps {
    forceMobile?: boolean;
    children: ReactNode;
}
/** @public @react */
declare function BreakPointProvider({ forceMobile, children }: BreakPointProviderProps): react__default.JSX.Element;
/** @public */
declare function useBreakpoint(): number;

/**
 * Returns true if the number of UNLOCKED selected shapes is at least min or at most max.
 * @public
 */
declare function useUnlockedSelectedShapesCount(min?: number, max?: number): number | boolean;
/** @public */
declare function useCanRedo(): boolean;
/** @public */
declare function useCanUndo(): boolean;
/**
 * Returns true if the user is in the select tool and has at least one shape selected.
 * This corresponds to the `canApplySelectionAction()` check in actions.tsx.
 * @public
 */
declare function useCanApplySelectionAction(): boolean;

/**
 * When the user copies or cuts, write the contents to the clipboard.
 *
 * @public
 */
declare function handleNativeOrMenuCopy(editor: Editor, context?: TLClipboardWriteInfo): Promise<boolean>;
/** @public */
declare function useMenuClipboardEvents(): {
    copy: (source: TLUiEventSource) => Promise<void>;
    cut: (source: TLUiEventSource) => Promise<void>;
    paste: (data: DataTransfer | ClipboardItem[], source: TLUiEventSource, point?: VecLike) => Promise<void>;
};
/** @public */
declare function useNativeClipboardEvents(): void;

/** @public */
declare function useShowCollaborationUi(): boolean;
/** @public */
declare function useCollaborationStatus(): "online" | "offline" | null;

/** @public */
type TLCopyType = 'svg' | 'png' | 'json';
/** @public */
interface CopyAsOptions extends Omit<TLImageExportOptions, 'format'> {
    /** The format to copy as. */
    format: TLCopyType;
}
/**
 * Copy the given shapes to the clipboard.
 *
 * @param editor - The editor instance.
 * @param ids - The ids of the shapes to copy.
 * @param format - The format to copy as. Defaults to png.
 * @param opts - Options for the copy.
 *
 * @public
 */
declare function copyAs(editor: Editor, ids: TLShapeId[], opts: CopyAsOptions): Promise<void>;

/** @public */
declare function useCopyAs(): (ids: TLShapeId[], format?: TLCopyType) => void;

/** @public */
declare function useExportAs(): (ids: TLShapeId[], opts?: {
    format?: TLExportType;
    name?: string;
    scale?: number;
}) => void;

/*!
 * The form-input filter pattern in `shouldSkipEvent` (including its list of non-text INPUT
 * types) is adapted from hotkeys-js, which this hook previously depended on.
 *
 * MIT License: https://github.com/jaywcjlove/hotkeys-js/blob/master/LICENSE
 * Copyright (c) 2015-present, Kenny Wong
 * Copyright (c) 2011-2013 Thomas Fuchs (https://github.com/madrobby/keymaster)
 * Source: https://github.com/jaywcjlove/hotkeys-js
 */

/** @public */
declare function useKeyboardShortcuts(): void;

/** @public */
declare function useLocalStorageState<T = any>(key: string, defaultValue: T): readonly [T, (setter: T | ((value: T) => T)) => void];

/** @public */
declare function useMenuIsOpen(id: string, cb?: (isOpen: boolean) => void): readonly [boolean, (isOpen: boolean) => void];

/** @public */
declare function useReadonly(): boolean;

/** @public */
declare function useRelevantStyles(stylesToCheck?: readonly StyleProp<any>[]): ReadonlySharedStyleMap | null;

/** @public */
interface BoxWidthHeight {
    w: number;
    h: number;
}
/**
 * Contains the size within the given box size
 *
 * @param originalSize - The size of the asset
 * @param containBoxSize - The container size
 * @returns Adjusted size
 * @public
 */
declare function containBoxSize(originalSize: BoxWidthHeight, containBoxSize: BoxWidthHeight): BoxWidthHeight;
/**
 * Resize an image Blob to be smaller than it is currently.
 *
 * @example
 * ```ts
 * const image = await (await fetch('/image.jpg')).blob()
 * const size = await getImageSize(image)
 * const resizedImage = await downsizeImage(image, size.w / 2, size.h / 2, { type: "image/jpeg", quality: 0.85 })
 * ```
 *
 * @param image - The image Blob.
 * @param width - The desired width.
 * @param height - The desired height.
 * @param opts - Options for the image.
 * @public
 */
declare function downsizeImage(blob: Blob, width: number, height: number, opts?: {
    type?: string;
    quality?: number;
}): Promise<Blob>;

/** @public */
interface TLTypeFace {
    url: string;
    display?: any;
    featureSettings?: string;
    stretch?: string;
    style?: string;
    unicodeRange?: string;
    variant?: string;
    weight?: string;
    format?: string;
}
/** @public */
declare function preloadFont(id: string, font: TLTypeFace, targetDocument?: Document): Promise<FontFace>;

/**
 * Put excalidraw clipboard content onto the current page.
 *
 * @param editor - The editor instance.
 * @param excalidrawClipboardContent - The excalidraw clipboard model.
 * @param point - The point at which to put the excalidraw content.
 * @public
 */
declare function putExcalidrawContent(editor: Editor, excalidrawClipboardContent: any, point?: VecLike): Promise<void>;

/** @public */
interface ExportAsOptions extends TLImageExportOptions {
    /** {@inheritdoc @draw-editor/editor#TLImageExportOptions.format} */
    format: TLExportType;
    /** Name of the exported file. If undefined a predefined name, based on the selection, will be used. */
    name?: string;
}
/**
 * Export the given shapes as files.
 *
 * @param editor - The editor instance.
 * @param ids - The ids of the shapes to export.
 * @param opts - Options for the export.
 *
 * @public
 */
declare function exportAs(editor: Editor, ids: TLShapeId[], opts: ExportAsOptions): Promise<void>;
/** @internal */
declare function downloadFile(file: File, doc?: Document): void;

/**
 * Remove a frame (or any frame-like container shape).
 *
 * @param editor - tldraw editor instance.
 * @param ids - Ids of the frames you wish to remove.
 *
 * @public
 */
declare function removeFrame(editor: Editor, ids: TLShapeId[]): void;
/**
 * Fit a frame (or any frame-like container shape) to its content.
 *
 * @param id - Id of the frame you wish to fit to content.
 * @param editor - tlraw editor instance.
 * @param opts - Options for fitting the frame.
 *
 * @public
 */
declare function fitFrameToContent(editor: Editor, id: TLShapeId, opts?: {
    padding: number;
}): void;

/*!
 * SVG/attribute allowlists and URI sanitization approach derived from DOMPurify.
 * DOMPurify — MIT License, Copyright (c) 2015 Mario Heiderich
 * https://github.com/cure53/DOMPurify/blob/main/LICENSE
 */
/**
 * Sanitizes an SVG string by removing dangerous elements, attributes, and URIs
 * while preserving safe content including foreignObject (for text rendering),
 * style elements (for fonts with data: URLs), and animation elements.
 * Embedded SVG data URIs on `<image>`/`<feImage>` are recursively sanitized.
 *
 * Returns the sanitized SVG string, or an empty string if the input was
 * malformed (parse error) or contained no safe content after sanitization.
 *
 * @public
 */
declare function sanitizeSvg(svgText: string): string;

/** @public */
declare const KeyboardShiftEnterTweakExtension: Extension<any, any>;
/**
 * Build tldraw's default TipTap extension set, optionally overriding the bundled `StarterKit`
 * options. The one lever most consumers want is turning individual nodes off (e.g. comments use a
 * headingless set via `getTipTapDefaultExtensions({ heading: false })`); because `StarterKit` is a
 * single umbrella extension, its sub-extensions can only be disabled through its config, not by
 * filtering the returned array.
 *
 * @public
 */
declare function getTipTapDefaultExtensions(starterKitOptions?: Partial<StarterKitOptions>): Extensions;
/**
 * Default extensions for the TipTap editor.
 *
 * @public
 */
declare const tipTapDefaultExtensions: Extensions;
/**
 * Renders HTML from a rich text string using an explicit set of TipTap extensions, rather than the
 * ones configured on an editor. Use this when rendering rich text outside of a shape's editor
 * config (e.g. comments, which render through their own headingless extension set).
 *
 * @param richText - The rich text content.
 * @param extensions - The TipTap extensions to render with.
 *
 * @public
 */
declare function renderHtmlFromRichTextWithExtensions(richText: TLRichText, extensions: Extensions): string;
/**
 * Renders HTML from a rich text string.
 *
 * @param editor - The editor instance.
 * @param richText - The rich text content.
 *
 * @public
 */
declare function renderHtmlFromRichText(editor: Editor, richText: TLRichText): string;
/**
 * Renders HTML from a rich text string for measurement.
 * @param editor - The editor instance.
 * @param richText - The rich text content.
 *
 * @public
 */
declare function renderHtmlFromRichTextForMeasurement(editor: Editor, richText: TLRichText): string;
/**
 * Renders plaintext from a rich text string.
 * @param editor - The editor instance.
 * @param richText - The rich text content.
 *
 * @public
 */
declare function renderPlaintextFromRichText(editor: Editor, richText: TLRichText): string;
/**
 * Renders JSONContent from html.
 * @param editor - The editor instance.
 * @param richText - The rich text content.
 *
 * @public
 */
declare function renderRichTextFromHTML(editor: Editor, html: string): TLRichText;
/** @public */
declare function defaultAddFontsFromNode(node: Node, state: RichTextFontVisitorState, addFont: (font: TLFontFace) => void): RichTextFontVisitorState;

/** @public */
declare function truncateStringWithEllipsis(str: string, maxLength: number): string;

/**
 * The pairs the selection gets wrapped in, keyed by the character you type: with `hello` selected,
 * typing `(` gives `(hello)` and typing `¡` gives `¡hello!`.
 *
 * Either half of a pair wraps in the whole pair. `¡` and `¿` are out of reach on most keyboard
 * layouts, so typing the `!` or `?` that closes them has to work too.
 *
 * A straight quote wraps in the curly pair, because {@link https://tiptap.dev/docs/editor/extensions/functionality/typography | Typography}
 * turns a typed `"` into `“` or `”` anyway. Inside code or monospace text it wraps in straight
 * quotes. Pass your own `pairs` to {@link WrapSelectionExtension} to wrap in straight quotes
 * everywhere, or to add pairs of your own.
 *
 * @public
 */
declare const defaultWrappingPairs: Record<string, readonly [string, string]>;
/**
 * Options for {@link WrapSelectionExtension}.
 *
 * @public
 */
interface WrapSelectionOptions {
    /**
     * The `[opening, closing]` pair to wrap the selection in, keyed by the character typed.
     * Defaults to {@link defaultWrappingPairs}.
     */
    pairs: Record<string, readonly [string, string]>;
}
/**
 * Wraps the selected text in a pair of matching characters instead of replacing it: select `hello`,
 * press `¡` or `!`, and you get `¡hello!`. See {@link defaultWrappingPairs} for the pairs, which
 * can be replaced or extended through the extension's `pairs` option.
 *
 * A backtick is the exception: it toggles the `code` mark on the selection instead, when the schema
 * has one.
 *
 * @public
 */
declare const WrapSelectionExtension: Extension<WrapSelectionOptions, any>;

/** @internal */
declare function buildFromV1Document(editor: Editor, _document: unknown): void;
/** @internal */
interface TLV1Handle {
    id: string;
    index: number;
    point: number[];
    canBind?: boolean;
    bindingId?: string;
}
/** @internal */
interface TLV1BaseBinding {
    id: string;
    toId: string;
    fromId: string;
}
/** @internal */
declare const TLV1ShapeType: {
    readonly Sticky: "sticky";
    readonly Ellipse: "ellipse";
    readonly Rectangle: "rectangle";
    readonly Triangle: "triangle";
    readonly Draw: "draw";
    readonly Arrow: "arrow";
    readonly Text: "text";
    readonly Group: "group";
    readonly Image: "image";
    readonly Video: "video";
};
/** @internal */
type TLV1ShapeType = (typeof TLV1ShapeType)[keyof typeof TLV1ShapeType];
/** @internal */
declare const TLV1ColorStyle: {
    readonly White: "white";
    readonly LightGray: "lightGray";
    readonly Gray: "gray";
    readonly Black: "black";
    readonly Green: "green";
    readonly Cyan: "cyan";
    readonly Blue: "blue";
    readonly Indigo: "indigo";
    readonly Violet: "violet";
    readonly Red: "red";
    readonly Orange: "orange";
    readonly Yellow: "yellow";
};
/** @internal */
type TLV1ColorStyle = (typeof TLV1ColorStyle)[keyof typeof TLV1ColorStyle];
/** @internal */
declare const TLV1SizeStyle: {
    readonly Small: "small";
    readonly Medium: "medium";
    readonly Large: "large";
};
/** @internal */
type TLV1SizeStyle = (typeof TLV1SizeStyle)[keyof typeof TLV1SizeStyle];
/** @internal */
declare const TLV1DashStyle: {
    readonly Draw: "draw";
    readonly Solid: "solid";
    readonly Dashed: "dashed";
    readonly Dotted: "dotted";
};
/** @internal */
type TLV1DashStyle = (typeof TLV1DashStyle)[keyof typeof TLV1DashStyle];
/** @internal */
declare const TLV1AlignStyle: {
    readonly Start: "start";
    readonly Middle: "middle";
    readonly End: "end";
    readonly Justify: "justify";
};
/** @internal */
type TLV1AlignStyle = (typeof TLV1AlignStyle)[keyof typeof TLV1AlignStyle];
/** @internal */
declare const TLV1FontStyle: {
    readonly Script: "script";
    readonly Sans: "sans";
    readonly Serif: "serif";
    readonly Mono: "mono";
};
/** @internal */
type TLV1FontStyle = (typeof TLV1FontStyle)[keyof typeof TLV1FontStyle];
/** @internal */
interface TLV1ShapeStyles {
    color: TLV1ColorStyle;
    size: TLV1SizeStyle;
    dash: TLV1DashStyle;
    font?: TLV1FontStyle;
    textAlign?: TLV1AlignStyle;
    isFilled?: boolean;
    scale?: number;
}
/** @internal */
interface TLV1BaseShape {
    id: string;
    parentId: string;
    childIndex: number;
    name: string;
    point: number[];
    assetId?: string;
    rotation?: number;
    children?: string[];
    isGhost?: boolean;
    isHidden?: boolean;
    isLocked?: boolean;
    isGenerated?: boolean;
    isAspectRatioLocked?: boolean;
    style: TLV1ShapeStyles;
    type: TLV1ShapeType;
    label?: string;
    handles?: Record<string, TLV1Handle>;
}
/** @internal */
interface TLV1DrawShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Draw;
    points: number[][];
    isComplete: boolean;
}
/** @internal */
interface TLV1RectangleShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Rectangle;
    size: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
interface TLV1EllipseShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Ellipse;
    radius: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
interface TLV1TriangleShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Triangle;
    size: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
declare const TLV1Decoration: {
    readonly Arrow: "arrow";
};
/** @internal */
type TLV1Decoration = (typeof TLV1Decoration)[keyof typeof TLV1Decoration];
/** @internal */
interface TLV1ArrowShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Arrow;
    bend: number;
    handles: {
        start: TLV1Handle;
        bend: TLV1Handle;
        end: TLV1Handle;
    };
    decorations?: {
        start?: TLV1Decoration;
        end?: TLV1Decoration;
        middle?: TLV1Decoration;
    };
    label?: string;
    labelPoint?: number[];
}
/** @internal */
interface TLV1ArrowBinding extends TLV1BaseBinding {
    handleId: keyof TLV1ArrowShape['handles'];
    distance: number;
    point: number[];
}
/** @internal */
type TLV1Binding = TLV1ArrowBinding;
/** @internal */
interface TLV1ImageShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Image;
    size: number[];
    assetId: string;
}
/** @internal */
interface TLV1VideoShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Video;
    size: number[];
    assetId: string;
    isPlaying: boolean;
    currentTime: number;
}
/** @internal */
interface TLV1TextShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Text;
    text: string;
}
/** @internal */
interface TLV1StickyShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Sticky;
    size: number[];
    text: string;
}
/** @internal */
interface TLV1GroupShape extends TLV1BaseShape {
    type: typeof TLV1ShapeType.Group;
    size: number[];
    children: string[];
}
/** @internal */
type TLV1Shape = TLV1RectangleShape | TLV1EllipseShape | TLV1TriangleShape | TLV1DrawShape | TLV1ArrowShape | TLV1TextShape | TLV1GroupShape | TLV1StickyShape | TLV1ImageShape | TLV1VideoShape;
/** @internal */
interface TLV1Page {
    id: string;
    name?: string;
    childIndex?: number;
    shapes: Record<string, TLV1Shape>;
    bindings: Record<string, TLV1Binding>;
}
/** @internal */
interface TLV1Bounds {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
    rotation?: number;
}
/** @internal */
interface TLV1PageState {
    id: string;
    selectedIds: string[];
    camera: {
        point: number[];
        zoom: number;
    };
    brush?: TLV1Bounds | null;
    pointedId?: string | null;
    hoveredId?: string | null;
    editingId?: string | null;
    bindingId?: string | null;
}
/** @internal */
declare const TLV1AssetType: {
    readonly Image: "image";
    readonly Video: "video";
};
/** @internal */
type TLV1AssetType = (typeof TLV1AssetType)[keyof typeof TLV1AssetType];
/** @internal */
interface TLV1ImageAsset extends TLV1BaseAsset {
    type: typeof TLV1AssetType.Image;
    fileName: string;
    src: string;
    size: number[];
}
/** @internal */
interface TLV1VideoAsset extends TLV1BaseAsset {
    type: typeof TLV1AssetType.Video;
    fileName: string;
    src: string;
    size: number[];
}
/** @internal */
interface TLV1BaseAsset {
    id: string;
    type: string;
}
/** @internal */
type TLV1Asset = TLV1ImageAsset | TLV1VideoAsset;
/** @internal */
interface TLV1Document {
    id: string;
    name: string;
    version: number;
    pages: Record<string, TLV1Page>;
    pageStates: Record<string, TLV1PageState>;
    assets: Record<string, TLV1Asset>;
}

/** @public */
declare const TLDRAW_FILE_EXTENSION: ".tldr";
/** @public */
interface TldrawFile {
    tldrawFileFormatVersion: number;
    schema: SerializedSchema;
    records: UnknownRecord[];
}
/** @public */
type TldrawFileParseError = {
    type: 'v1File';
    data: any;
} | {
    type: 'notATldrawFile';
    cause: unknown;
} | {
    type: 'fileFormatVersionTooNew';
    version: number;
} | {
    type: 'migrationFailed';
    reason: MigrationFailureReason;
} | {
    type: 'invalidRecords';
    cause: unknown;
};
/** @public */
declare function parseTldrawJsonFile({ json, schema, }: {
    schema: TLSchema;
    json: string;
}): Result<TLStore, TldrawFileParseError>;
/** @public */
declare function serializeTldrawJson(editor: Editor): Promise<string>;
/** @public */
declare function serializeTldrawJsonBlob(editor: Editor): Promise<Blob>;
/** @internal */
declare function parseAndLoadDocument(editor: Editor, document: string, msg: (id: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>) => string, addToast: TLUiToastsContextType['addToast'], onV1FileLoad?: () => void, forceDarkMode?: boolean): Promise<void>;

export { ASPECT_RATIO_OPTIONS, ASPECT_RATIO_TO_VALUE, AccessibilityMenu, AlignMenuItems, ArrangeMenuSubmenu, ArrowBindingHintOverlayUtil, ArrowBindingUtil, ArrowDownToolbarItem, ArrowHintOverlayUtil, ArrowLeftToolbarItem, ArrowRightToolbarItem, ArrowShapeTool, ArrowShapeUtil, ArrowToolbarItem, ArrowUpToolbarItem, AssetToolbarItem, AssetUrlsProvider, BookmarkAssetUtil, BookmarkShapeUtil, BreakPointProvider, BrushOverlayUtil, CenteredTopPanelContainer, CheckBoxToolbarItem, ClipboardMenuGroup, CloudToolbarItem, CollaboratorBrushOverlayUtil, CollaboratorCursorOverlayUtil, CollaboratorHintOverlayUtil, CollaboratorScribbleOverlayUtil, CollaboratorShapeIndicatorOverlayUtil, ColorSchemeMenu, CommentToolbarItem, DefaultContextMenu as ContextMenu, ConversionsMenuGroup, ConvertToBookmarkMenuItem, ConvertToEmbedMenuItem, CopyAsMenuGroup, CopyMenuItem, CursorChatItem, CutMenuItem, DEFAULT_EMBED_DEFINITIONS, DEFAULT_MAX_ASSET_SIZE, DEFAULT_MAX_IMAGE_DIMENSION, DebugFlags, DefaultA11yAnnouncer, DefaultActionsMenu, DefaultActionsMenuContent, DefaultContextMenu, DefaultContextMenuContent, DefaultDebugMenu, DefaultDebugMenuContent, DefaultDialogs, DefaultFollowingIndicator, DefaultFontFaces, DefaultHelpMenu, DefaultHelpMenuContent, DefaultHelperButtons, DefaultHelperButtonsContent, DefaultImageToolbar, DefaultImageToolbarContent, DefaultKeyboardShortcutsDialog, DefaultKeyboardShortcutsDialogContent, DefaultMainMenu, DefaultMainMenuContent, DefaultMenuPanel, DefaultMinimap, DefaultNavigationPanel, DefaultNoteShapeAttribution, DefaultPageMenu, DefaultPeopleMenu, DefaultPeopleMenuAvatar, DefaultPeopleMenuContent, DefaultPeopleMenuFacePile, DefaultPeopleMenuItem, DefaultQuickActions, DefaultQuickActionsContent, DefaultRichTextToolbar, DefaultRichTextToolbarContent, DefaultSharePanel, DefaultStylePanel, DefaultStylePanelContent, DefaultToasts, DefaultToolbar, DefaultToolbarContent, DefaultUserPresenceEditor, DefaultVideoToolbar, DefaultVideoToolbarContent, DefaultZoomMenu, DefaultZoomMenuContent, DeleteMenuItem, DiamondToolbarItem, DistributeMenuItems, DrawShapeTool, DrawShapeUtil, DrawToolbarItem, DuplicateMenuItem, EditLinkMenuItem, EditMenuSubmenu, EditSubmenu, EllipseToolbarItem, EmbedShapeUtil, EraserTool, EraserToolbarItem, ExampleDialog, ExportAsMenuGroup, ExportFileContentSubMenu, ExtrasGroup, FeatureFlags, FitFrameToContentMenuItem, FrameShapeTool, FrameShapeUtil, FrameToolbarItem, GeoShapeTool, GeoShapeUtil, GroupMenuItem, GroupOrUngroupMenuItem, HandTool, HandToolbarItem, HeartToolbarItem, HexagonToolbarItem, HighlightShapeTool, HighlightShapeUtil, HighlightToolbarItem, ImageAssetUtil, ImageShapeUtil, InputModeMenu, KeyboardShiftEnterTweakExtension, KeyboardShortcutsMenuItem, LanguageMenu, LaserTool, LaserToolbarItem, LineShapeTool, LineShapeUtil, LineToolbarItem, LockGroup, MiscMenuGroup, MobileStylePanel, MoveToPageMenu, NoteShapeTool, NoteShapeUtil, NoteToolbarItem, OfflineIndicator, OvalToolbarItem, OverflowingToolbar, PORTRAIT_BREAKPOINT, PageItemInput, PageItemSubmenu, PasteMenuItem, PathBuilder, PathBuilderGeometry2d, DefaultPeopleMenu as PeopleMenu, PlainTextArea, PlainTextLabel, PreferencesGroup, PrintItem, RTL_LANGUAGES, RectangleToolbarItem, RemoveFrameMenuItem, ReorderMenuItems, ReorderMenuSubmenu, RhombusToolbarItem, RichTextArea, RichTextLabel, RichTextSVG, RotateCWMenuItem, ScribbleOverlayUtil, SelectAllMenuItem, SelectTool, SelectToolbarItem, SelectionForegroundOverlayUtil, ShapeHandleOverlayUtil, ShapeIndicatorOverlayUtil, SnapIndicatorOverlayUtil, Spinner, StackMenuItems, StarToolbarItem, StylePanelArrowKindPicker, StylePanelArrowheadPicker, StylePanelButtonPicker, StylePanelButtonPickerInline, StylePanelColorPicker, StylePanelContextProvider, StylePanelDashPicker, StylePanelDoubleDropdownPicker, StylePanelDoubleDropdownPickerInline, StylePanelDropdownPicker, StylePanelDropdownPickerInline, StylePanelFillPicker, StylePanelFontPicker, StylePanelGeoShapePicker, StylePanelLabelAlignPicker, StylePanelOpacityPicker, StylePanelSection, StylePanelSizePicker, StylePanelSplinePicker, StylePanelSubheading, StylePanelTextAlignPicker, TLDRAW_FILE_EXTENSION, TLV1AlignStyle, TLV1AssetType, TLV1ColorStyle, TLV1DashStyle, TLV1Decoration, TLV1FontStyle, TLV1ShapeType, TLV1SizeStyle, TextShapeTool, TextShapeUtil, TextToolbarItem, Tldraw, TldrawImage, TldrawUi, TldrawUiA11yProvider, TldrawUiButton, TldrawUiButtonCheck, TldrawUiButtonIcon, TldrawUiButtonLabel, TldrawUiColumn, TldrawUiComponentsProvider, TldrawUiContextProvider, TldrawUiContextualToolbar, TldrawUiDialogBody, TldrawUiDialogCloseButton, TldrawUiDialogFooter, TldrawUiDialogHeader, TldrawUiDialogTitle, TldrawUiDialogsProvider, TldrawUiDropdownMenuCheckboxItem, TldrawUiDropdownMenuContent, TldrawUiDropdownMenuGroup, TldrawUiDropdownMenuIndicator, TldrawUiDropdownMenuItem, TldrawUiDropdownMenuRoot, TldrawUiDropdownMenuSub, TldrawUiDropdownMenuSubContent, TldrawUiDropdownMenuSubTrigger, TldrawUiDropdownMenuTrigger, TldrawUiEventsProvider, TldrawUiGrid, TldrawUiIcon, TldrawUiInFrontOfTheCanvas, TldrawUiInput, TldrawUiKbd, TldrawUiMenuActionCheckboxItem, TldrawUiMenuActionItem, TldrawUiMenuCheckboxItem, TldrawUiMenuContextProvider, TldrawUiMenuGroup, TldrawUiMenuItem, TldrawUiMenuSubmenu, TldrawUiMenuToolItem, TldrawUiOrientationProvider, TldrawUiPopover, TldrawUiPopoverContent, TldrawUiPopoverTrigger, TldrawUiRow, TldrawUiSelect, TldrawUiSelectContent, TldrawUiSelectItem, TldrawUiSelectTrigger, TldrawUiSelectValue, TldrawUiSlider, TldrawUiToastsProvider, TldrawUiToolbar, TldrawUiToolbarButton, TldrawUiToolbarToggleGroup, TldrawUiToolbarToggleItem, TldrawUiTooltip, TldrawUiTooltipProvider, TldrawUiTranslationProvider, ToggleAutoSizeMenuItem, ToggleDebugModeItem, ToggleDynamicSizeModeItem, ToggleEdgeScrollingItem, ToggleEnhancedA11yModeItem, ToggleFocusModeItem, ToggleGridItem, ToggleInvertZoomItem, ToggleKeyboardShortcutsItem, ToggleLockMenuItem, TogglePasteAtCursorItem, ToggleReduceMotionItem, ToggleSnapModeItem, ToggleToolLockItem, ToggleToolLockedButton, ToggleTransparentBgMenuItem, ToggleWrapModeItem, ToolbarItem, TrapezoidToolbarItem, TriangleToolbarItem, UndoRedoGroup, UngroupMenuItem, UnlockAllMenuItem, VideoAssetUtil, VideoShapeUtil, ViewSubmenu, WrapSelectionExtension, XBoxToolbarItem, ZoomBrushOverlayUtil, ZoomOrRotateMenuItem, ZoomTo100MenuItem, ZoomToFitMenuItem, ZoomToSelectionMenuItem, ZoomTool, allDefaultFontFaces, buildFromV1Document, centerSelectionAroundPoint, clearArrowTargetState, containBoxSize, copyAs, createBookmarkFromUrl, createEmptyBookmarkShape, createShapesForAssets, defaultAddFontsFromNode, defaultAssetUtils, defaultBindingUtils, defaultEditorAssetUrls, defaultGeoTypeDefinitions, defaultHandleExternalEmbedContent, defaultHandleExternalExcalidrawContent, defaultHandleExternalFileAsset, defaultHandleExternalFileContent, defaultHandleExternalFileReplaceContent, defaultHandleExternalSvgTextContent, defaultHandleExternalTextContent, defaultHandleExternalTldrawContent, defaultHandleExternalUrlAsset, defaultHandleExternalUrlContent, defaultOverlayUtils, defaultShapeTools, defaultShapeUtils, defaultTools, defaultWrappingPairs, downloadFile, downsizeImage, embedShapePermissionDefaults, exportAs, fitFrameToContent, getArrowBindings, getArrowInfo, getArrowTargetState, getArrowTerminalsInArrowSpace, getAssetInfo, getColorStyleItems, getCropBox, getDefaultCrop, getDisplayValues, getEmbedInfo, getFontFamily, getFontStyleItems, getGeoTypeDefinition, getHitShapeOnCanvasPointerDown, getPointsFromDrawSegment, getPointsFromDrawSegments, getStroke, getStrokeOutlinePoints, getStrokePoints, getSvgPathFromStrokePoints, getTipTapDefaultExtensions, getUncroppedSize, handleNativeOrMenuCopy, hideAllTooltips, iconTypes, notifyIfFileNotAllowed, onDragFromToolbarToCreateShape, parseAndLoadDocument, parseTldrawJsonFile, preloadFont, putExcalidrawContent, registerDefaultExternalContentHandlers, registerDefaultSideEffects, registerLocale, removeFrame, renderHtmlFromRichText, renderHtmlFromRichTextForMeasurement, renderHtmlFromRichTextWithExtensions, renderPlaintextFromRichText, renderRichTextFromHTML, sanitizeSvg, serializeTldrawJson, serializeTldrawJsonBlob, setDefaultEditorAssetUrls, setDefaultUiAssetUrls, startEditingShapeWithRichText, tipTapDefaultExtensions, truncateStringWithEllipsis, unknownEmbedShapePermissionOverrides, unwrapLabel, updateArrowTargetState, useA11y, useActions, useAssetUrls, useBreakpoint, useCanApplySelectionAction, useCanRedo, useCanUndo, useCollaborationStatus, useCopyAs, useCurrentTranslation, useDefaultHelpers, useDialogs, useDirection, useEditablePlainText, useEditableRichText, useExportAs, useImageOrVideoAsset, useIsToolSelected, useKeyboardShortcuts, useLocalStorageState, useMaybeCurrentTranslation, useMenuClipboardEvents, useMenuIsOpen, useNativeClipboardEvents, usePrefersReducedMotion, useReadonly, useRelevantStyles, useSelectedShapesAnnouncer, useShowCollaborationUi, useStylePanelContext, useTldrawUiComponents, useTldrawUiOrientation, useToasts, useTools, useTranslation, useUiEvents, useUnlockedSelectedShapesCount };
export type { A11yPriority, A11yProviderProps, ASPECT_RATIO_OPTION, ActionsProviderProps, AlertSeverity, ArrowShapeOptions, ArrowShapeUtilDisplayValues, ArrowTargetState, AssetUrlsProviderProps, BasePathBuilderOpts, BookmarkShapeOptions, BookmarkShapeUtilDisplayValues, BoxWidthHeight, BreakPointProviderProps, BrushOverlayUtilDisplayValues, BrushOverlayUtilOptions, CenteredTopPanelContainerProps, CopyAsOptions, CropBoxOptions, CubicBezierToPathBuilderCommand, CustomDebugFlags, CustomEmbedDefinition, DashedPathBuilderOpts, DebugFlagsProps, DefaultEmbedConfig, DefaultEmbedDefinitionType, DefaultImageToolbarContentProps, DefaultPeopleMenuContentProps, DefaultPeopleMenuProps, DefaultRichTextToolbarContentProps, DefaultToolbarProps, DefaultVideoToolbarContentProps, DrawPathBuilderDOpts, DrawPathBuilderOpts, DrawShapeOptions, DrawShapeUtilDisplayValues, ElbowArrowBox, ElbowArrowBoxEdges, ElbowArrowBoxes, ElbowArrowEdge, ElbowArrowInfo, ElbowArrowInfoWithoutRoute, ElbowArrowMidpointHandle, ElbowArrowOptions, ElbowArrowRange, ElbowArrowRoute, ElbowArrowSide, ElbowArrowSideReason, ElbowArrowTargetBox, EmbedDefinition, EmbedShapeOptions, EmbedShapeUtilDisplayValues, EventsProviderProps, ExampleDialogProps, ExportAsOptions, FeatureFlagsProps, FrameShapeOptions, FrameShapeUtilDisplayValues, GeoShapeOptions, GeoShapeUtilDisplayValues, GeoTypeDefinition, GoogleMapsEmbedConfig, HighlightShapeOptions, HighlightShapeUtilDisplayValues, ImageShapeOptions, ImageShapeUtilDisplayValues, LineShapeOptions, LineShapeUtilDisplayValues, LineToPathBuilderCommand, MoveToPathBuilderCommand, NonePathBuilderOpts, NoteShapeOptions, NoteShapeUtilDisplayValues, OnDragFromToolbarToCreateShapesOpts, OverflowingToolbarProps, PageItemInputProps, PageItemSubmenuProps, PathBuilderCommand, PathBuilderCommandBase, PathBuilderCommandInfo, PathBuilderCommandOpts, PathBuilderLineOpts, PathBuilderOpts, PathBuilderToDOpts, DefaultPeopleMenuProps as PeopleMenuProps, PlainTextLabelProps, RichTextLabelProps, RichTextSVGProps, ShapeOptionsWithDisplayValues, SolidPathBuilderOpts, StrokeOptions, StrokePoint, StylePanelButtonPickerProps, StylePanelContext, StylePanelContextProviderProps, StylePanelDoubleDropdownPickerProps, StylePanelDropdownPickerProps, StylePanelSectionProps, StylePanelSubheadingProps, StyleValuesForUi, TLArcArrowInfo, TLArcInfo, TLArrowBindingHintOverlay, TLArrowBindings, TLArrowHintOverlay, TLArrowInfo, TLArrowPoint, TLBrushOverlay, TLCollaboratorBrushOverlay, TLCollaboratorCursorOverlay, TLCollaboratorHintOverlay, TLCollaboratorScribbleOverlay, TLCollaboratorShapeIndicatorOverlay, TLComponents, TLCopyType, TLDefaultExternalContentHandlerOpts, TLDefaultFont, TLDefaultFonts, TLEditorAssetUrls, TLElbowArrowInfo, TLEmbedDefinition, TLEmbedResult, TLEmbedShapePermissions, TLExternalContentProps, TLNoteShapeAttributionComponent, TLNoteShapeAttributionProps, TLScribbleOverlay, TLSelectionForegroundOverlay, TLShapeHandleOverlay, TLShapeIndicatorOverlay, TLSnapIndicatorOverlay, TLStraightArrowInfo, TLTypeFace, TLUiA11y, TLUiA11yContextType, TLUiActionItem, TLUiActionsContextType, TLUiActionsMenuProps, TLUiAssetUrlOverrides, TLUiAssetUrls, TLUiButtonCheckProps, TLUiButtonIconProps, TLUiButtonLabelProps, TLUiButtonProps, TLUiComponents, TLUiComponentsProviderProps, TLUiContextMenuProps, TLUiContextProviderProps, TLUiContextualToolbarProps, TLUiDebugMenuProps, TLUiDialog, TLUiDialogBodyProps, TLUiDialogFooterProps, TLUiDialogHeaderProps, TLUiDialogProps, TLUiDialogTitleProps, TLUiDialogsContextType, TLUiDialogsProviderProps, TLUiDropdownMenuCheckboxItemProps, TLUiDropdownMenuContentProps, TLUiDropdownMenuGroupProps, TLUiDropdownMenuItemProps, TLUiDropdownMenuRootProps, TLUiDropdownMenuSubContentProps, TLUiDropdownMenuSubProps, TLUiDropdownMenuSubTriggerProps, TLUiDropdownMenuTriggerProps, TLUiEventContextType, TLUiEventData, TLUiEventHandler, TLUiEventMap, TLUiEventSource, TLUiHelpMenuProps, TLUiHelperButtonsProps, TLUiIconJsx, TLUiIconProps, TLUiIconType, TLUiImageToolbarProps, TLUiInputProps, TLUiKbdProps, TLUiKeyboardShortcutsDialogProps, TLUiLayoutProps, TLUiMainMenuProps, TLUiMenuActionCheckboxItemProps, TLUiMenuActionItemProps, TLUiMenuCheckboxItemProps, TLUiMenuContextProviderProps, TLUiMenuContextType, TLUiMenuGroupProps, TLUiMenuItemProps, TLUiMenuSubmenuProps, TLUiMenuToolItemProps, TLUiOverrideHelpers, TLUiOverrides, TLUiPeopleMenuAvatarProps, TLUiPeopleMenuFacePileProps, TLUiPeopleMenuItemProps, TLUiPopoverContentProps, TLUiPopoverProps, TLUiPopoverTriggerProps, TLUiQuickActionsProps, TLUiRichTextToolbarProps, TLUiSelectContentProps, TLUiSelectItemProps, TLUiSelectProps, TLUiSelectTriggerProps, TLUiSelectValueProps, TLUiSliderProps, TLUiStylePanelProps, TLUiToast, TLUiToastAction, TLUiToastsContextType, TLUiToastsProviderProps, TLUiToolItem, TLUiToolbarButtonProps, TLUiToolbarProps, TLUiToolbarToggleGroupProps, TLUiToolbarToggleItemProps, TLUiToolsContextType, TLUiToolsProviderProps, TLUiTranslation, TLUiTranslationContextType, TLUiTranslationKey, TLUiTranslationProviderProps, TLUiVideoToolbarProps, TLUiZoomMenuProps, TLV1ArrowBinding, TLV1ArrowShape, TLV1Asset, TLV1BaseAsset, TLV1BaseBinding, TLV1BaseShape, TLV1Binding, TLV1Bounds, TLV1Document, TLV1DrawShape, TLV1EllipseShape, TLV1GroupShape, TLV1Handle, TLV1ImageAsset, TLV1ImageShape, TLV1Page, TLV1PageState, TLV1RectangleShape, TLV1Shape, TLV1ShapeStyles, TLV1StickyShape, TLV1TextShape, TLV1TriangleShape, TLV1VideoAsset, TLV1VideoShape, TLZoomBrushOverlay, TextAreaProps, TextShapeOptions, TextShapeUtilDisplayValues, TldrawBaseProps, TldrawFile, TldrawFileParseError, TldrawImageProps, TldrawProps, TldrawUiOrientationContext, TldrawUiOrientationProviderProps, TldrawUiProps, TldrawUiTooltipProps, TldrawUiTooltipProviderProps, ToggleToolLockedButtonProps, ToolbarItemProps, UpdateArrowTargetStateOpts, UseImageOrVideoAssetOptions, VideoShapeOptions, VideoShapeUtilDisplayValues, WrapSelectionOptions };
