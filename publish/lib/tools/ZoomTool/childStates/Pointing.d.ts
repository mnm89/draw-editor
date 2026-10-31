import { StateNode, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Pointing extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        onInteractionEnd?: string;
    };
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd: string;
    }): void;
    onPointerUp(): void;
    onPointerMove(): void;
    onCancel(): void;
    private complete;
    private cancel;
}
