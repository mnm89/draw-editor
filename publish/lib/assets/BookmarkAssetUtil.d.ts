import { AssetUtil, TLBookmarkAsset } from '../../types/editor/index';
/** @public */
export declare class BookmarkAssetUtil extends AssetUtil<TLBookmarkAsset> {
    static type: "bookmark";
    static props: {
        title: import("../../types/validate/index").Validator<string>;
        description: import("../../types/validate/index").Validator<string>;
        image: import("../../types/validate/index").Validator<string>;
        favicon: import("../../types/validate/index").Validator<string>;
        src: import("../../types/validate/index").Validator<string | null>;
    };
    static migrations: import("../../types/store/index").MigrationSequence;
    getDefaultProps(): TLBookmarkAsset['props'];
}
