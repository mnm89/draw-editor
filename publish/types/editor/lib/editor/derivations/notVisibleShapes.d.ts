import { TLShapeId } from '../../../../tlschema/index';
import type { Editor } from '../Editor';
/**
 * Non visible shapes are shapes outside of the viewport page bounds.
 *
 * @param editor - Instance of the tldraw Editor.
 * @returns Incremental derivation of non visible shapes.
 */
export declare function notVisibleShapes(editor: Editor): import("../../../../state/index").Computed<Set<TLShapeId>, unknown>;
