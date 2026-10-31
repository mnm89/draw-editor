import { Group2d, IndexKey, ShapeUtil, SvgExportContext, TLHandle, TLNoteShape, TLNoteShapeProps, TLResizeInfo, TLShapeId } from '../../../types/editor/index';
import { ShapeOptionsWithDisplayValues } from '../shared/getDisplayValues';
import { TLNoteShapeAttributionComponent } from './DefaultNoteShapeAttribution';
/** @public */
export interface NoteShapeUtilDisplayValues {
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
export interface NoteShapeOptions extends ShapeOptionsWithDisplayValues<TLNoteShape, NoteShapeUtilDisplayValues> {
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
export declare class NoteShapeUtil extends ShapeUtil<TLNoteShape> {
    static type: "note";
    static props: import("../../../types/tlschema/index").RecordProps<TLNoteShape>;
    static migrations: import("../../../types/tlschema/index").TLPropsMigrations;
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
    getFontFaces(shape: TLNoteShape): import("../../../types/tlschema/index").TLFontFace[];
    component(shape: TLNoteShape): import("react").JSX.Element;
    getIndicatorPath(shape: TLNoteShape): Path2D;
    toSvg(shape: TLNoteShape, ctx: SvgExportContext): import("react").JSX.Element;
    onBeforeCreate(next: TLNoteShape): {
        props: {
            growY: number;
            fontSizeAdjustment: number;
            color: import("../../../types/tlschema/index").TLDefaultColorStyle;
            labelColor: import("../../../types/tlschema/index").TLDefaultColorStyle;
            size: import("../../../types/tlschema/index").TLDefaultSizeStyle;
            font: import("../../../types/tlschema/index").TLDefaultFontStyle;
            align: import("../../../types/tlschema/index").TLDefaultHorizontalAlignStyle;
            verticalAlign: import("../../../types/tlschema/index").TLDefaultVerticalAlignStyle;
            url: string;
            richText: import("../../../types/tlschema/index").TLRichText;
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
        parentId: import("../../../types/tlschema/index").TLParentId;
        isLocked: boolean;
        opacity: import("../../../types/tlschema/index").TLOpacityType;
        meta: import("../../../types/utils/index").JsonObject;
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
