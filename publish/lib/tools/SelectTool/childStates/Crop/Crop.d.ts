import { StateNode, TLStateNodeConstructor } from '../../../../../types/editor/index';
export declare class Crop extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    markId: string;
    onEnter(): void;
    didExit: boolean;
    onExit(): void;
    onCancel(): void;
}
