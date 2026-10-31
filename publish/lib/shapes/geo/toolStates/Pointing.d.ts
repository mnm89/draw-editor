import { StateNode, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Pointing extends StateNode {
    static id: string;
    onPointerUp(): void;
    onLongPress(): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private complete;
    private cancel;
}
