import { Box, StateNode, TLPointerEventInfo } from '../../../../types/editor/index';
export declare class ZoomBrushing extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        onInteractionEnd?: string;
    };
    zoomBrush: Box;
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd: string;
    }): void;
    onExit(): void;
    onPointerMove(): void;
    onPointerUp(): void;
    onCancel(): void;
    private update;
    private cancel;
    private complete;
}
