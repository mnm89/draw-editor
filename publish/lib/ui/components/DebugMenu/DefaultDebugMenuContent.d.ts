import { DebugFlag, Editor } from '../../../../types/editor/index';
import React from 'react';
/** @public */
export interface CustomDebugFlags {
    customDebugFlags?: Record<string, DebugFlag<boolean>>;
    customFeatureFlags?: Record<string, DebugFlag<boolean>>;
}
/** @public @react */
export declare function DefaultDebugMenuContent({ customDebugFlags, customFeatureFlags, }: CustomDebugFlags): React.JSX.Element;
/** @public */
export interface DebugFlagsProps {
    customDebugFlags?: Record<string, DebugFlag<boolean>> | undefined;
}
/** @public @react */
export declare function DebugFlags(props: DebugFlagsProps): React.JSX.Element | null;
/** @public */
export interface FeatureFlagsProps {
    customFeatureFlags?: Record<string, DebugFlag<boolean>> | undefined;
}
/** @public @react */
export declare function FeatureFlags(props: FeatureFlagsProps): React.JSX.Element | null;
/** @public */
export interface ExampleDialogProps {
    title?: string;
    body?: React.ReactNode;
    cancel?: string;
    confirm?: string;
    displayDontShowAgain?: boolean;
    maxWidth?: string;
    onCancel(): void;
    onContinue(): void;
}
/** @public @react */
export declare function ExampleDialog({ title, body, cancel, confirm, displayDontShowAgain, maxWidth, onCancel, onContinue, }: ExampleDialogProps): React.JSX.Element;
/** @internal */
export declare function createNShapes(editor: Editor, n: number): void;
