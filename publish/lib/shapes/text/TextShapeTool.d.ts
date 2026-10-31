import { StateNode, TLStateNodeConstructor } from '../../../types/editor/index';
/** @public */
export declare class TextShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    shapeType: string;
}
