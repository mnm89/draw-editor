import { StateNode, TLKeyboardEventInfo, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Idle extends StateNode {
    static id: string;
    onPointerDown(info: TLPointerEventInfo): void;
    onEnter(): void;
    onKeyUp(info: TLKeyboardEventInfo): void;
    onCancel(): void;
}
