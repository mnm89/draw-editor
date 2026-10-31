import { Editor, TLShape, TLShapeId } from '../../../types/editor/index';
/**
 * Remove a frame (or any frame-like container shape).
 *
 * @param editor - tldraw editor instance.
 * @param ids - Ids of the frames you wish to remove.
 *
 * @public
 */
export declare function removeFrame(editor: Editor, ids: TLShapeId[]): void;
/**
 * The ids from `ids` that a new frame could actually hold. Locked shapes stay put, matching
 * group, and an arrow bound to a shape that will not be in the frame is skipped because the
 * arrow binding util would reparent it straight back out.
 *
 * @internal
 */
export declare function getFrameableShapeIds(editor: Editor, ids: TLShapeId[]): TLShapeId[];
/** @internal */
export declare const DEFAULT_FRAME_PADDING = 50;
export declare function getFrameChildrenBounds(children: (TLShape | undefined)[], editor: Editor, opts?: {
    padding: number;
}): {
    w: number;
    h: number;
    dx: number;
    dy: number;
};
/**
 * Fit a frame (or any frame-like container shape) to its content.
 *
 * @param id - Id of the frame you wish to fit to content.
 * @param editor - tlraw editor instance.
 * @param opts - Options for fitting the frame.
 *
 * @public
 */
export declare function fitFrameToContent(editor: Editor, id: TLShapeId, opts?: {
    padding: number;
}): void;
