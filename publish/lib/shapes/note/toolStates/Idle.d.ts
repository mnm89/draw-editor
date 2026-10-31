import { StateNode, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Idle extends StateNode {
    static id: string;
    onPointerDown(info: TLPointerEventInfo): void;
    onEnter(): void;
    onCancel(): void;
}
