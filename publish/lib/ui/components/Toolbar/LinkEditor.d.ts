import { TiptapEditor } from '../../../../types/editor/index';
/** @public */
export interface LinkEditorProps {
    textEditor: TiptapEditor;
    value: string;
    onClose(): void;
}
/** @public @react */
export declare function LinkEditor({ textEditor, value: initialValue, onClose }: LinkEditorProps): import("react").JSX.Element;
