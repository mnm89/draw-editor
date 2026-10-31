import { TLShapeId } from '../../../../types/editor/index';
/** @public */
export interface AltTextEditorProps {
    shapeId: TLShapeId;
    onClose(): void;
    source: 'image-toolbar' | 'video-toolbar';
}
/** @public @react */
export declare function AltTextEditor({ shapeId, onClose, source }: AltTextEditorProps): import("react").JSX.Element;
