import { Editor } from '../../types/editor/index';
import { ActionsProviderProps, TLUiActionsContextType } from './context/actions';
import { TLUiToolsContextType, TLUiToolsProviderProps } from './hooks/useTools';
import { TLUiTranslationProviderProps } from './hooks/useTranslation/useTranslation';
export declare const MimeTypeContext: import("react").Context<string[] | undefined>;
/** @public */
export declare function useDefaultHelpers(): {
    addToast: (toast: Omit<import("./context/toasts").TLUiToast, "id"> & {
        id?: string;
    }) => string;
    removeToast: (id: import("./context/toasts").TLUiToast["id"]) => string;
    clearToasts: () => void;
    addDialog: (dialog: Omit<import("./context/dialogs").TLUiDialog, "id"> & {
        id?: string;
    }) => string;
    removeDialog: (id: string) => string;
    clearDialogs: () => void;
    msg: (id?: Exclude<string, import("../..").TLUiTranslationKey> | string) => string;
    isMobile: boolean;
    insertMedia: () => Promise<void>;
    replaceImage: () => Promise<void>;
    replaceVideo: () => Promise<void>;
    printSelectionOrPages: () => Promise<void>;
    cut: (source: import("./context/events").TLUiEventSource) => Promise<void>;
    copy: (source: import("./context/events").TLUiEventSource) => Promise<void>;
    paste: (data: DataTransfer | ClipboardItem[], source: import("./context/events").TLUiEventSource, point?: import("../../types/editor/index").VecLike) => Promise<void>;
    copyAs: (ids: import("../../types/tlschema/index").TLShapeId[], format?: import("../..").TLCopyType) => void;
    exportAs: (ids: import("../../types/tlschema/index").TLShapeId[], opts?: {
        format?: import("../../types/editor/index").TLExportType;
        name?: string;
        scale?: number;
    }) => void;
    getEmbedDefinition: (url: string) => import("../..").TLEmbedResult;
};
/** @public */
export type TLUiOverrideHelpers = ReturnType<typeof useDefaultHelpers>;
/** @public */
export interface TLUiOverrides {
    actions?(editor: Editor, actions: TLUiActionsContextType, helpers: TLUiOverrideHelpers): TLUiActionsContextType;
    tools?(editor: Editor, tools: TLUiToolsContextType, helpers: TLUiOverrideHelpers): TLUiToolsContextType;
    translations?: TLUiTranslationProviderProps['overrides'];
}
export interface TLUiOverridesWithoutDefaults {
    actions?: ActionsProviderProps['overrides'];
    tools?: TLUiToolsProviderProps['overrides'];
    translations?: TLUiTranslationProviderProps['overrides'];
}
export declare function mergeOverrides(overrides: TLUiOverrides[], defaultHelpers: TLUiOverrideHelpers): TLUiOverridesWithoutDefaults;
/** @internal */
export declare function useMergedTranslationOverrides(overrides?: TLUiOverrides[] | TLUiOverrides): NonNullable<TLUiTranslationProviderProps['overrides']>;
export declare function useMergedOverrides(overrides?: TLUiOverrides[] | TLUiOverrides): TLUiOverridesWithoutDefaults;
