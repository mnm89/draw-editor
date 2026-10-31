import { ReadonlySharedStyleMap, StyleProp } from '../../../../types/editor/index';
/** @public */
export interface StylePanelContext {
    styles: ReadonlySharedStyleMap;
    enhancedA11yMode: boolean;
    onHistoryMark(id: string): void;
    onValueChange<T>(style: StyleProp<T>, value: T): void;
    onOpacityChange(opacity: number): void;
}
/** @public */
export interface StylePanelContextProviderProps {
    children: React.ReactNode;
    styles: ReadonlySharedStyleMap;
}
/** @public @react */
export declare function StylePanelContextProvider({ children, styles }: StylePanelContextProviderProps): import("react").JSX.Element;
/** @public */
export declare function useStylePanelContext(): StylePanelContext;
