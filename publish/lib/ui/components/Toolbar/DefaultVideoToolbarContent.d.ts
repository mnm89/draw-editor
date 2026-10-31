import { TLVideoShape } from '../../../../types/editor/index';
/** @public */
export interface DefaultVideoToolbarContentProps {
    videoShapeId: TLVideoShape['id'];
    onEditAltTextStart(): void;
}
/** @public @react */
export declare const DefaultVideoToolbarContent: import("react").NamedExoticComponent<DefaultVideoToolbarContentProps>;
