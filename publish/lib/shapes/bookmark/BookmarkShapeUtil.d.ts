import { BaseBoxShapeUtil, Rectangle2d, TLAssetId, TLBookmarkShape, TLBookmarkShapeProps } from '../../../types/editor/index';
import type { ShapeOptionsWithDisplayValues } from '../shared/getDisplayValues';
/** @public */
export type BookmarkShapeUtilDisplayValues = object;
/** @public */
export interface BookmarkShapeOptions extends ShapeOptionsWithDisplayValues<TLBookmarkShape, BookmarkShapeUtilDisplayValues> {
}
/** @public */
export declare class BookmarkShapeUtil extends BaseBoxShapeUtil<TLBookmarkShape> {
    static type: "bookmark";
    static props: import("../../../types/tlschema/index").RecordProps<TLBookmarkShape>;
    static migrations: import("../../../types/tlschema/index").TLPropsMigrations;
    options: BookmarkShapeOptions;
    canResize(shape: TLBookmarkShape): boolean;
    hideSelectionBoundsFg(shape: TLBookmarkShape): boolean;
    getText(shape: TLBookmarkShape): string;
    getAriaDescriptor(shape: TLBookmarkShape): string | undefined;
    getDefaultProps(): TLBookmarkShape['props'];
    getGeometry(shape: TLBookmarkShape): Rectangle2d;
    component(shape: TLBookmarkShape): import("react").JSX.Element;
    getIndicatorPath(shape: TLBookmarkShape): Path2D;
    onBeforeCreate(next: TLBookmarkShape): {
        props: {
            h: number;
            w: number;
            assetId: TLAssetId | null;
            url: string;
        };
        id: import("../../../types/tlschema/index").TLShapeId;
        typeName: "shape";
        type: "bookmark";
        x: number;
        y: number;
        rotation: number;
        index: import("../../../types/utils/index").IndexKey;
        parentId: import("../../../types/tlschema/index").TLParentId;
        isLocked: boolean;
        opacity: import("../../../types/tlschema/index").TLOpacityType;
        meta: import("../../../types/utils/index").JsonObject;
    };
    onBeforeUpdate(prev: TLBookmarkShape, shape: TLBookmarkShape): TLBookmarkShape | undefined;
    getInterpolatedProps(startShape: TLBookmarkShape, endShape: TLBookmarkShape, t: number): TLBookmarkShapeProps;
}
export declare function BookmarkShapeComponent({ assetId, rotation, url, h, showImageContainer, }: {
    assetId: TLAssetId | null;
    rotation: number;
    h: number;
    url: string;
    showImageContainer?: boolean;
}): import("react").JSX.Element;
