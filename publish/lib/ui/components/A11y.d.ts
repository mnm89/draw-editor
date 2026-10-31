import { Editor, TLShapeId } from '../../../types/editor/index';
export declare function SkipToMainContent(): import("react").JSX.Element;
/** @public @react */
export declare const DefaultA11yAnnouncer: import("react").MemoExoticComponent<() => "" | import("react").JSX.Element | undefined>;
/**
 * Core function to generate accessibility announcements for selected shapes
 * @public
 */
export declare function generateShapeAnnouncementMessage(args: {
    editor: Editor;
    selectedShapeIds: TLShapeId[];
    msg(id: string, values?: Record<string, any>): string;
}): string;
/** @public */
export declare function useSelectedShapesAnnouncer(): void;
