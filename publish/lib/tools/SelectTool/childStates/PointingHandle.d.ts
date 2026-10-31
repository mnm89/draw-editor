import { StateNode, TLClickEventInfo, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class PointingHandle extends StateNode {
    static id: string;
    didCtrlOnEnter: boolean;
    info: TLPointerEventInfo & {
        target: "handle";
    };
    isDoubleClick: boolean;
    onEnter(info: TLPointerEventInfo & {
        target: 'handle';
    }): void;
    onExit(): void;
    onPointerUp(): void;
    onDoubleClick(info: TLClickEventInfo): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onLongPress(): void;
    private startDraggingHandle;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private cancel;
}
