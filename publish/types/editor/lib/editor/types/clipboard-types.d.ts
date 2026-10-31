import { SerializedSchema } from '../../../../store/index';
import { TLAsset, TLBinding, TLShape, TLShapeId, TLUser } from '../../../../tlschema/index';
/** @public */
export interface TLContent {
    shapes: TLShape[];
    bindings: TLBinding[] | undefined;
    rootShapeIds: TLShapeId[];
    assets: TLAsset[];
    schema: SerializedSchema;
    users?: TLUser[];
}
