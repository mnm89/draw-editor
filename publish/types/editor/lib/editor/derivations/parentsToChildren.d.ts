import { Computed } from '../../../../state/index';
import { TLParentId, TLShapeId, TLStore } from '../../../../tlschema/index';
type ParentShapeIdsToChildShapeIds = Record<TLParentId, TLShapeId[]>;
export declare function parentsToChildren(store: TLStore): Computed<ParentShapeIdsToChildShapeIds, unknown>;
export {};
