import { Editor, Group2d, ShapeUtil, SvgExportContext, TLArrowShape, TLArrowShapeProps, TLHandle, TLHandleDragInfo, TLResizeInfo, TLShapePartial, TLShapeUtilCanBeLaidOutOpts, TLShapeUtilCanBindOpts, TLShapeUtilCanvasSvgDef } from '../../../types/editor/index';
import React from 'react';
import { ArrowShapeOptions } from './arrow-types';
/** @public */
export declare class ArrowShapeUtil extends ShapeUtil<TLArrowShape> {
    static type: "arrow";
    static props: import("../../../types/tlschema/index").RecordProps<TLArrowShape>;
    static migrations: import("../../../types/store/index").MigrationSequence;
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
    getFontFaces(shape: TLArrowShape): import("../../../types/tlschema/index").TLFontFace[];
    getDefaultProps(): TLArrowShape['props'];
    getGeometry(shape: TLArrowShape): Group2d;
    getHandles(shape: TLArrowShape): TLHandle[];
    getText(shape: TLArrowShape): string;
    onHandleDrag(shape: TLArrowShape, info: TLHandleDragInfo<TLArrowShape>): ({
        id: import("../../../types/tlschema/index").TLShapeId;
        type: "arrow";
        props?: Partial<TLArrowShapeProps> | undefined;
        meta?: Partial<import("../../../types/utils/index").JsonObject> | undefined;
    } & Partial<Omit<TLArrowShape, "type" | "props" | "id" | "meta">>) | {
        id: import("../../../types/tlschema/index").TLShapeId;
        type: "arrow";
        props: {
            bend: number;
        };
    } | {
        id: import("../../../types/tlschema/index").TLShapeId;
        type: "arrow";
        props: {
            elbowMidPoint: number;
        };
    } | undefined;
    private onArcMidpointHandleDrag;
    private onElbowMidpointHandleDrag;
    private onTerminalHandleDrag;
    onTranslateStart(shape: TLArrowShape): ({
        id: import("../../../types/tlschema/index").TLShapeId;
        type: "arrow";
        props?: Partial<TLArrowShapeProps> | undefined;
        meta?: Partial<import("../../../types/utils/index").JsonObject> | undefined;
    } & Partial<Omit<TLArrowShape, "type" | "props" | "id" | "meta">>) | undefined;
    onTranslate(initialShape: TLArrowShape, shape: TLArrowShape): void;
    private readonly _resizeInitialBindings;
    onResize(shape: TLArrowShape, info: TLResizeInfo<TLArrowShape>): {
        props: {
            start: import("../../../types/tlschema/index").VecModel;
            end: import("../../../types/tlschema/index").VecModel;
            bend: number;
        };
    };
    onDoubleClickHandle(shape: TLArrowShape, handle: TLHandle): TLShapePartial<TLArrowShape> | void;
    component(shape: TLArrowShape): React.JSX.Element | null;
    getIndicatorPath(shape: TLArrowShape): Path2D | {
        path: Path2D;
        clipPath: Path2D;
        additionalPaths: Path2D[];
    } | undefined;
    onEditStart(shape: TLArrowShape): void;
    toSvg(shape: TLArrowShape, ctx: SvgExportContext): React.JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    getInterpolatedProps(startShape: TLArrowShape, endShape: TLArrowShape, progress: number): TLArrowShapeProps;
}
export declare function getArrowLength(editor: Editor, shape: TLArrowShape): number;
