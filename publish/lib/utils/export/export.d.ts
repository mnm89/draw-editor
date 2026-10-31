import { Editor, TLImageExportOptions, TLShapeId } from '../../../types/editor/index';
export declare function exportToString(editor: Editor, ids: TLShapeId[], format: 'svg' | 'json', opts?: TLImageExportOptions): Promise<string>;
export declare function exportToImagePromiseForClipboard(editor: Editor, ids: TLShapeId[], opts?: TLImageExportOptions): {
    blobPromise: Promise<Blob>;
    mimeType: string;
};
