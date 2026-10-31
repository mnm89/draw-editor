import { Circle2d, Polygon2d, ShapeUtil, SvgExportContext, TLHighlightShape, TLHighlightShapeProps, TLResizeInfo } from '../../../types/editor/index';
import type { ShapeOptionsWithDisplayValues } from '../shared/getDisplayValues';
/** @public */
export interface HighlightShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
    underlayOpacity: number;
    overlayOpacity: number;
}
/** @public */
export interface HighlightShapeOptions extends ShapeOptionsWithDisplayValues<TLHighlightShape, HighlightShapeUtilDisplayValues> {
    /**
     * The maximum number of points in a line before the draw tool will begin a new shape.
     * A higher number will lead to poor performance while drawing very long lines.
     */
    readonly maxPointsPerShape: number;
}
/** @public */
export declare class HighlightShapeUtil extends ShapeUtil<TLHighlightShape> {
    static type: "highlight";
    static props: import("../../../types/tlschema/index").RecordProps<TLHighlightShape>;
    static migrations: import("../../../types/tlschema/index").TLPropsMigrations;
    options: HighlightShapeOptions;
    hideResizeHandles(shape: TLHighlightShape): boolean;
    hideRotateHandle(shape: TLHighlightShape): boolean;
    hideSelectionBoundsFg(shape: TLHighlightShape): boolean;
    getDefaultProps(): TLHighlightShape['props'];
    getGeometry(shape: TLHighlightShape): Polygon2d | Circle2d;
    component(shape: TLHighlightShape): import("react").JSX.Element;
    backgroundComponent(shape: TLHighlightShape): import("react").JSX.Element;
    getIndicatorPath(shape: TLHighlightShape): Path2D;
    toSvg(shape: TLHighlightShape, ctx: SvgExportContext): import("react").JSX.Element;
    toBackgroundSvg(shape: TLHighlightShape, ctx: SvgExportContext): import("react").JSX.Element;
    onResize(shape: TLHighlightShape, info: TLResizeInfo<TLHighlightShape>): {
        props: {
            scaleX: number;
            scaleY: number;
        };
    } | undefined;
    getInterpolatedProps(startShape: TLHighlightShape, endShape: TLHighlightShape, t: number): TLHighlightShapeProps;
}
