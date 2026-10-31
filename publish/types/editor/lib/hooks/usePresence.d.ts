import { TLInstancePresence, TLUserId } from '../../../tlschema/index';
/**
 * @returns The latest presence of the user matching userId
 * @public
 */
export declare function usePresence(userId: TLUserId): TLInstancePresence | null;
