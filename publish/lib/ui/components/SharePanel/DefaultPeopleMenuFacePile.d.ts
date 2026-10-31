import { TLUserId } from '../../../../types/editor/index';
/** @public */
export interface TLUiPeopleMenuFacePileProps {
    userIds: TLUserId[];
    userName: string;
    userColor: string;
}
/** @public @react */
export declare function DefaultPeopleMenuFacePile({ userIds, userName, userColor, }: TLUiPeopleMenuFacePileProps): import("react").JSX.Element;
