import React from 'react';
/** @public */
export interface TLUiPopoverProps {
    id: string;
    open?: boolean;
    children: React.ReactNode;
    onOpenChange?(isOpen: boolean): void;
    className?: string;
}
/** @public @react */
export declare function TldrawUiPopover({ id, children, onOpenChange, open, className }: TLUiPopoverProps): React.JSX.Element;
/** @public */
export interface TLUiPopoverTriggerProps {
    children?: React.ReactNode;
}
/** @public @react */
export declare function TldrawUiPopoverTrigger({ children }: TLUiPopoverTriggerProps): React.JSX.Element;
/** @public */
export interface TLUiPopoverContentProps {
    children: React.ReactNode;
    side: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    alignOffset?: number;
    sideOffset?: number;
    /**
     * Minimum distance to keep between the popover and the viewport edge before it
     * shifts to stay in view. Defaults to Radix's `0`.
     */
    collisionPadding?: number;
    disableEscapeKeyDown?: boolean;
    autoFocusFirstButton?: boolean;
}
/** @public @react */
export declare function TldrawUiPopoverContent({ side, children, align, sideOffset, alignOffset, collisionPadding, disableEscapeKeyDown, autoFocusFirstButton, }: TLUiPopoverContentProps): React.JSX.Element;
