import React, { ReactNode } from 'react';
/** @public */
export interface BreakPointProviderProps {
    forceMobile?: boolean;
    children: ReactNode;
}
/** @public @react */
export declare function BreakPointProvider({ forceMobile, children }: BreakPointProviderProps): React.JSX.Element;
/** @public */
export declare function useBreakpoint(): number;
