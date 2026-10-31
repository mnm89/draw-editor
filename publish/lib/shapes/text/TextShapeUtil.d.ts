import { Rectangle2d, ShapeUtil, SvgExportContext, TLGeometryOpts, TLResizeInfo, TLShapeId, TLTextShape } from '../../../types/editor/index';
import { ShapeOptionsWithDisplayValues } from '../shared/getDisplayValues';
/** @public */
export interface TextShapeUtilDisplayValues {
    color: string;
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: string;
    fontStyle: string;
    fontVariant: string;
}
/** @public */
export interface TextShapeOptions extends ShapeOptionsWithDisplayValues<TLTextShape, TextShapeUtilDisplayValues> {
    /** How much addition padding should be added to the horizontal geometry of the shape when binding to an arrow? */
    extraArrowHorizontalPadding: number;
    /** Whether to show the outline of the text shape (using the same color as the canvas). This helps with overlapping shapes. It does not show up on Safari, where text outline is a performance issues. */
    showTextOutline: boolean;
}
/** @public */
export declare class TextShapeUtil extends ShapeUtil<TLTextShape> {
    static type: "text";
    static props: import("../../../types/tlschema/index").RecordProps<TLTextShape>;
    static migrations: import("../../../types/tlschema/index").TLPropsMigrations;
    options: TextShapeOptions;
    getDefaultProps(): TLTextShape['props'];
    getMinDimensions(shape: TLTextShape): {
        width: number;
        height: number;
    };
    getGeometry(shape: TLTextShape, opts: TLGeometryOpts): Rectangle2d;
    getFontFaces(shape: TLTextShape): import("../../../types/tlschema/index").TLFontFace[];
    getText(shape: TLTextShape): string;
    canEdit(shape: TLTextShape): boolean;
    isAspectRatioLocked(shape: TLTextShape): boolean;
    component(shape: TLTextShape): import("react").JSX.Element;
    getIndicatorPath(shape: TLTextShape): Path2D | undefined;
    toSvg(shape: TLTextShape, ctx: SvgExportContext): import("react").JSX.Element;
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
            color: import("../../../types/tlschema/index").TLDefaultColorStyle;
            size: import("../../../types/tlschema/index").TLDefaultSizeStyle;
            font: import("../../../types/tlschema/index").TLDefaultFontStyle;
            textAlign: import("../../../types/tlschema/index").TLDefaultTextAlignStyle;
            richText: import("../../../types/tlschema/index").TLRichText;
            scale: number;
            autoSize: boolean;
        };
        id: TLShapeId;
        typeName: "shape";
        type: "text";
        rotation: number;
        index: import("../../../types/utils/index").IndexKey;
        parentId: import("../../../types/tlschema/index").TLParentId;
        isLocked: boolean;
        opacity: import("../../../types/tlschema/index").TLOpacityType;
        meta: import("../../../types/utils/index").JsonObject;
    } | undefined;
}
