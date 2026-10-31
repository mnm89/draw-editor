import { Editor, TLExternalContent, VecLike } from '../../../../types/editor/index';
/** @internal */
export interface PutPastedExternalContentMeta {
    source: 'native-event' | 'clipboard-read';
    point?: VecLike;
}
/** @internal */
export declare function putPastedExternalContent(editor: Editor, content: TLExternalContent<unknown>, meta: PutPastedExternalContentMeta): Promise<void>;
