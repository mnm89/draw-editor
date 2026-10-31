import { Editor, TLShapeId } from '../../../types/editor/index';
/**
 * Tracks changes made to a gesture's shapes from outside the gesture itself.
 *
 * Snapshot-based gestures (translate, resize, rotate) recompute their shapes'
 * positions from a snapshot taken at the start of the gesture, recomputed every
 * frame as `snapshot + gesture delta`. That math reads nothing live, so a change
 * made to those shapes by something other than the gesture mid-interaction (e.g.
 * a `rotateShapesBy` or `nudgeShapes` keyboard shortcut) is stomped by the next
 * frame.
 *
 * This tracker lets a gesture notice such a change cheaply so it can re-anchor
 * its snapshot onto the current shapes:
 *
 * - wrap the gesture's own writes in {@link GestureShapeChangeTracker.ignoreChanges}
 *   so they aren't mistaken for external changes; each resulting shape-change
 *   callback exits in O(1) before the tracked-ID lookup,
 * - check {@link GestureShapeChangeTracker.getAndClearChanged} at the top of each
 *   update; when it returns true, the gesture re-anchors its snapshot.
 *
 * @internal
 */
export declare class GestureShapeChangeTracker {
    private readonly editor;
    private isApplyingOwnChange;
    private changed;
    private dispose?;
    private trackedShapeIds;
    constructor(editor: Editor);
    start(shapeIds: Iterable<TLShapeId>): void;
    stop(): void;
    setTrackedShapeIds(shapeIds: Iterable<TLShapeId>): void;
    /** Forget any pending external change, e.g. after bailing to a mark. */
    clear(): void;
    /** Returns whether an external change has happened since the last call, and resets the flag. */
    getAndClearChanged(): boolean;
    /** Run the gesture's own writes so the tracker doesn't treat them as external. */
    ignoreChanges<T>(fn: () => T): T;
}
