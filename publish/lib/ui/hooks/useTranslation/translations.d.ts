import { TLUiTranslationKey } from "./TLUiTranslationKey";
/** @public */
export declare const RTL_LANGUAGES: Set<string>;
/** @public */
export interface TLUiTranslation {
    readonly locale: string;
    readonly label: string;
    readonly messages: Record<TLUiTranslationKey, string>;
    readonly dir: "rtl" | "ltr";
}
/** @public */
export declare function registerLocale(locale: string, translation: {
    label: string;
    dir?: "rtl" | "ltr";
    messages: Partial<Record<TLUiTranslationKey, string>>;
}): void;
/** @internal */
export declare function getAvailableLocales(): {
    locale: string;
    label: string;
}[];
/** @internal */
export declare function fetchTranslation(locale: TLUiTranslation["locale"]): Promise<TLUiTranslation>;
