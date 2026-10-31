import { StateNode, TLPointerEventInfo, TLRotationSnapshot } from '../../../../types/editor/index';
export declare class Rotating extends StateNode {
    static id: string;
    static trackPerformance: boolean;
    snapshot: TLRotationSnapshot;
    info: Extract<TLPointerEventInfo, {
        target: "selection";
    }> & {
        onInteractionEnd?: string | (() => void);
    };
    markId: string;
    private changeTracker;
    onEnter(info: TLPointerEventInfo & {
        target: 'selection';
        onInteractionEnd?: string | (() => void);
    }): void;
    onExit(): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    private update;
    private updateShapes;
    private reanchorSnapshot;
    private cancel;
    private complete;
    _getRotationFromPointerPosition({ snapToNearestDegree }: {
        snapToNearestDegree: boolean;
    }): number;
}
