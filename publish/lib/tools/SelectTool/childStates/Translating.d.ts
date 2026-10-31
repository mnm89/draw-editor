import { BoundsSnapPoint, Editor, MatModel, StateNode, TLNoteShape, TLPointerEventInfo, TLShape, TLTickEventInfo, Vec } from '../../../../types/editor/index';
import { DragAndDropManager } from '../DragAndDropManager';
export type TranslatingInfo = TLPointerEventInfo & {
    target: 'shape';
    isCreating?: boolean;
    creatingMarkId?: string;
    onCreate?(): void;
    onInteractionEnd?: string | (() => void);
};
export declare class Translating extends StateNode {
    static id: string;
    static trackPerformance: boolean;
    info: TranslatingInfo;
    selectionSnapshot: TranslatingSnapshot;
    snapshot: TranslatingSnapshot;
    markId: string;
    isCloning: boolean;
    isCreating: boolean;
    onCreate?: (shape: TLShape | null) => void;
    dragAndDropManager: DragAndDropManager;
    private changeTracker;
    onEnter(info: TranslatingInfo): void;
    onExit(): void;
    onTick({ elapsed }: TLTickEventInfo): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    protected startCloning(): void;
    protected stopCloning(): void;
    reset(): void;
    protected complete(): void;
    private cancel;
    protected handleStart(): void;
    protected handleEnd(): void;
    protected updateShapes(): void;
    private updateShapesIgnoringExternalChanges;
    private foldExternalChangesIntoSnapshot;
    private rescueShapesWithDeletedParents;
    protected updateParentTransforms(): void;
}
declare function getTranslatingSnapshot(editor: Editor): {
    averagePagePoint: Vec;
    movingShapes: TLShape[];
    shapeSnapshots: MovingShapeSnapshot[];
    initialPageBounds: import("../../../../types/editor/index").Box;
    initialSnapPoints: BoundsSnapPoint[];
    noteAdjacentPositions: Vec[] | undefined;
    noteSnapshot: (MovingShapeSnapshot & {
        shape: TLNoteShape;
    }) | undefined;
    noteCenterOffset: Vec | undefined;
    lastAppliedOffset: Vec | null;
};
export type TranslatingSnapshot = ReturnType<typeof getTranslatingSnapshot>;
export interface MovingShapeSnapshot {
    shape: TLShape;
    pagePoint: Vec;
    pageRotation: number;
    parentTransform: MatModel | null;
}
export declare function moveShapesToPoint({ editor, snapshot, }: {
    editor: Editor;
    snapshot: TranslatingSnapshot;
}): void;
export {};
