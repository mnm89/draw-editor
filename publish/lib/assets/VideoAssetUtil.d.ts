import { AssetUtil, TLAssetId, TLVideoAsset } from '../../types/editor/index';
/** @public */
export declare class VideoAssetUtil extends AssetUtil<TLVideoAsset> {
    static type: "video";
    static props: {
        w: import("../../types/validate/index").Validator<number>;
        h: import("../../types/validate/index").Validator<number>;
        name: import("../../types/validate/index").Validator<string>;
        isAnimated: import("../../types/validate/index").Validator<boolean>;
        mimeType: import("../../types/validate/index").Validator<string | null>;
        src: import("../../types/validate/index").Validator<string | null>;
        fileSize: import("../../types/validate/index").Validator<number | undefined>;
    };
    static migrations: import("../../types/store/index").MigrationSequence;
    options: {
        supportedMimeTypes: readonly string[] | null;
    };
    getDefaultProps(): TLVideoAsset['props'];
    getSupportedMimeTypes(): readonly string[];
    getAssetFromFile(file: File, assetId: TLAssetId): Promise<TLVideoAsset | null>;
}
