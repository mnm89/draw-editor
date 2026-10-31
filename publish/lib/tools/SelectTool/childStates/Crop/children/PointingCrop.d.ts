import { StateNode, TLClickEventInfo, TLPointerEventInfo } from '../../../../../../types/editor/index';
export declare class PointingCrop extends StateNode {
    static id: string;
    private pendingDoubleClick;
    onEnter(): void;
    onCancel(): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onLongPress(info: TLPointerEventInfo): void;
    onPointerUp(info: TLPointerEventInfo): void;
    onDoubleClick(info: TLClickEventInfo): void;
    startDragging(info: TLPointerEventInfo): void;
}
