import { TLImageShape } from '../../../../types/editor/index';
/** @public */
export interface DefaultImageToolbarContentProps {
    imageShapeId: TLImageShape['id'];
    isManipulating: boolean;
    onEditAltTextStart(): void;
    onManipulatingStart(): void;
    onManipulatingEnd(): void;
}
/** @public @react */
export declare const DefaultImageToolbarContent: import("react").NamedExoticComponent<DefaultImageToolbarContentProps>;
