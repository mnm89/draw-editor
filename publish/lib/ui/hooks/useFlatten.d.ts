import { Editor, TLShapeId } from '../../../types/editor/index';
export declare function flattenShapesToImages(editor: Editor, shapeIds: TLShapeId[], flattenImageBoundsExpand?: number): Promise<TLShapeId[] | undefined>;
export declare function useFlatten(): (ids: TLShapeId[]) => Promise<TLShapeId[] | undefined>;
