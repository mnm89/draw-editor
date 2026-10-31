import { HandleSnapGeometry, ShapeUtil, SvgExportContext, TLHandle, TLHandleDragInfo, TLLineShape, TLLineShapePoint, TLResizeInfo } from '../../../types/editor/index';
import { ShapeOptionsWithDisplayValues } from '../shared/getDisplayValues';
import { PathBuilderGeometry2d } from '../shared/PathBuilder';
/** @public */
export interface LineShapeUtilDisplayValues {
    strokeColor: string;
    strokeWidth: number;
}
/** @public */
export interface LineShapeOptions extends ShapeOptionsWithDisplayValues<TLLineShape, LineShapeUtilDisplayValues> {
}
/** @public */
export declare class LineShapeUtil extends ShapeUtil<TLLineShape> {
    static type: "line";
    static props: import("../../../types/tlschema/index").RecordProps<TLLineShape>;
    static migrations: import("../../../types/tlschema/index").TLPropsMigrations;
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
                    index: import("../../../types/utils/index").IndexKey;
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
                    index: import("../../../types/utils/index").IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: import("../../../types/tlschema/index").TLDefaultColorStyle;
            dash: import("../../../types/tlschema/index").TLDefaultDashStyle;
            size: import("../../../types/tlschema/index").TLDefaultSizeStyle;
            spline: import("../../../types/tlschema/index").TLLineShapeSplineStyle;
            scale: number;
        };
        id: import("../../../types/tlschema/index").TLShapeId;
        typeName: "shape";
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: import("../../../types/utils/index").IndexKey;
        parentId: import("../../../types/tlschema/index").TLParentId;
        isLocked: boolean;
        opacity: import("../../../types/tlschema/index").TLOpacityType;
        meta: import("../../../types/utils/index").JsonObject;
    };
    onHandleDragStart(shape: TLLineShape, { handle }: TLHandleDragInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: TLLineShapePoint | {
                    id: import("../../../types/utils/index").IndexKey;
                    index: import("../../../types/utils/index").IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: import("../../../types/tlschema/index").TLDefaultColorStyle;
            dash: import("../../../types/tlschema/index").TLDefaultDashStyle;
            size: import("../../../types/tlschema/index").TLDefaultSizeStyle;
            spline: import("../../../types/tlschema/index").TLLineShapeSplineStyle;
            scale: number;
        };
        id: import("../../../types/tlschema/index").TLShapeId;
        typeName: "shape";
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: import("../../../types/utils/index").IndexKey;
        parentId: import("../../../types/tlschema/index").TLParentId;
        isLocked: boolean;
        opacity: import("../../../types/tlschema/index").TLOpacityType;
        meta: import("../../../types/utils/index").JsonObject;
    } | undefined;
    component(shape: TLLineShape): import("react").JSX.Element;
    getIndicatorPath(shape: TLLineShape): Path2D;
    toSvg(shape: TLLineShape, ctx: SvgExportContext): import("react").JSX.Element;
    getHandleSnapGeometry(shape: TLLineShape): HandleSnapGeometry;
    getInterpolatedProps(startShape: TLLineShape, endShape: TLLineShape, t: number): TLLineShape['props'];
}
