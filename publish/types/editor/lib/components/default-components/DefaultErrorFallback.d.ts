import { ComponentType } from 'react';
import { Editor } from '../../editor/Editor';
/** @public */
export interface TLErrorFallbackProps {
    /** The error that was caught. */
    error: unknown;
    /**
     * Only set when the caller renders the fallback with an editor; the editor's own error
     * boundaries pass just `error`.
     */
    editor?: Editor;
}
/** @public */
export type TLErrorFallbackComponent = ComponentType<TLErrorFallbackProps>;
/** @public @react */
export declare function DefaultErrorFallback({ error, editor }: TLErrorFallbackProps): import("react").JSX.Element;
