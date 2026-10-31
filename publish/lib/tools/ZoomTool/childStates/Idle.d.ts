import { StateNode, TLKeyboardEventInfo, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class Idle extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        onInteractionEnd?: string;
    };
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd: string;
    }): void;
    onPointerDown(): void;
    onKeyDown(info: TLKeyboardEventInfo): void;
}
