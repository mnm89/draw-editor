import { StateNode, TLClickEventInfo, TLStateNodeConstructor } from '../../../types/editor/index';
/** @public */
export declare class HandTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static children(): TLStateNodeConstructor[];
    onDoubleClick(info: TLClickEventInfo): void;
}
