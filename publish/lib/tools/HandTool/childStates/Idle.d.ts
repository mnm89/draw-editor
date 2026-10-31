import { StateNode, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Idle extends StateNode {
    static id: string;
    onEnter(): void;
    onPointerDown(info: TLPointerEventInfo): void;
    onCancel(): void;
}
