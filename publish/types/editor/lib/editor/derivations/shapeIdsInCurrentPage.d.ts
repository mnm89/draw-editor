import { TLPageId, TLShapeId, TLStore } from '../../../../tlschema/index';
/**
 * A derivation that returns a list of shape ids in the current page.
 *
 * @param store - The tldraw store.
 * @param getCurrentPageId - A function that returns the current page id.
 */
export declare function deriveShapeIdsInCurrentPage(store: TLStore, getCurrentPageId: () => TLPageId): import("../../../../state/index").Computed<Set<TLShapeId>, unknown>;
