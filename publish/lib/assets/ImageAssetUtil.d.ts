import { AssetUtil, TLAssetId, TLImageAsset } from '../../types/editor/index';
/** @public */
export declare class ImageAssetUtil extends AssetUtil<TLImageAsset> {
    static type: "image";
    static props: {
        w: import("../../types/validate/index").Validator<number>;
        h: import("../../types/validate/index").Validator<number>;
        name: import("../../types/validate/index").Validator<string>;
        isAnimated: import("../../types/validate/index").Validator<boolean>;
        mimeType: import("../../types/validate/index").Validator<string | null>;
        src: import("../../types/validate/index").Validator<string | null>;
        fileSize: import("../../types/validate/index").Validator<number | undefined>;
        pixelRatio: import("../../types/validate/index").Validator<number | undefined>;
    };
    static migrations: import("../../types/store/index").MigrationSequence;
    options: {
        maxDimension: number;
        supportedMimeTypes: readonly string[] | null;
    };
    getDefaultProps(): TLImageAsset['props'];
    getSupportedMimeTypes(): readonly string[];
    getAssetFromFile(file: File, assetId: TLAssetId): Promise<TLImageAsset | null>;
}
