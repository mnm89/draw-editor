import { TLStoreOptions, TLStoreSchemaOptions } from '../config/createTLStore';
/** @public */
export declare function useTLStore(opts: TLStoreOptions): import("../../../tlschema/index").TLStore;
/** @public */
export declare function useTLSchemaFromUtils(opts: TLStoreSchemaOptions): import("../../../store/index").StoreSchema<import("../../../tlschema/index").TLRecord, import("../../../tlschema/index").TLStoreProps>;
