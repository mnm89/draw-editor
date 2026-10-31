import { TLAssetUtilConstructor } from '../editor/assets/AssetUtil';
/** @public */
export type TLAnyAssetUtilConstructor = TLAssetUtilConstructor<any>;
export declare function checkAssets(customAssets: readonly TLAnyAssetUtilConstructor[]): TLAnyAssetUtilConstructor[];
