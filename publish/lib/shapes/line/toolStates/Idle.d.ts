import { StateNode, TLShapeId } from '../../../../types/editor/index';
export declare class Idle extends StateNode {
    static id: string;
    private shapeId;
    onEnter(info: {
        shapeId: TLShapeId;
    }): void;
    onPointerDown(): void;
    onCancel(): void;
}
