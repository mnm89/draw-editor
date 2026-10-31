import { StateNode, TLClickEventInfo, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class PointingCanvas extends StateNode {
    static id: string;
    onEnter(info: TLPointerEventInfo & {
        target: 'canvas';
    }): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onPointerUp(info: TLPointerEventInfo): void;
    onDoubleClick(info: TLClickEventInfo): void;
    onComplete(): void;
    onCancel(): void;
    onInterrupt(): void;
    private complete;
}
