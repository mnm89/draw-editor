import { StateNode, TLStateNodeConstructor } from '../../../types/editor/index';
/** @public */
export declare class EraserTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static children(): TLStateNodeConstructor[];
    info: {
        onInteractionEnd?: string;
    };
    onEnter(info?: {
        onInteractionEnd?: string;
    }): void;
    onExit(): void;
    maybeReturnToOriginatingTool(): void;
}
