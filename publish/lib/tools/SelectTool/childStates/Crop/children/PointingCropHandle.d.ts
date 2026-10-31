import { StateNode, TLClickEventInfo, TLPointerEventInfo } from '../../../../../../types/editor/index';
type TLPointingCropHandleInfo = TLPointerEventInfo & {
    target: 'selection';
} & {
    onInteractionEnd?: string | (() => void);
};
export declare class PointingCropHandle extends StateNode {
    static id: string;
    private info;
    private pendingDoubleClick;
    onEnter(info: TLPointingCropHandleInfo): void;
    onExit(): void;
    onPointerMove(): void;
    onLongPress(): void;
    private startCropping;
    onPointerUp(): void;
    onDoubleClick(info: TLClickEventInfo): void;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private cancel;
}
export {};
