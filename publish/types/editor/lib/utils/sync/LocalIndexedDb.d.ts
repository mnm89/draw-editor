import { RecordsDiff, SerializedStore } from '../../../../store/index';
import { TLStoreSchema } from '../../../../tlschema/index';
import { TLSessionStateSnapshot } from '../../config/TLSessionStateSnapshot';
/** @internal */
export declare const Table: {
    readonly Records: 'records';
    readonly Schema: 'schema';
    readonly SessionState: 'session_state';
    readonly Assets: 'assets';
};
/** @internal */
export type StoreName = (typeof Table)[keyof typeof Table];
/** @internal */
export declare class LocalIndexedDb {
    private getDbPromise;
    private isClosed;
    private pendingTransactionSet;
    /** @internal */
    static connectedInstances: Set<LocalIndexedDb>;
    constructor(persistenceKey: string);
    private getDb;
    /**
     * Wait for any pending transactions to be completed. Useful for tests.
     *
     * @internal
     */
    pending(): Promise<void>;
    close(): Promise<void>;
    private tx;
    load({ sessionId }?: {
        sessionId?: string;
    }): Promise<{
        records: any[];
        schema: any;
        sessionStateSnapshot: TLSessionStateSnapshot | undefined;
    }>;
    storeChanges({ schema, changes, sessionId, sessionStateSnapshot, }: {
        schema: TLStoreSchema;
        changes: RecordsDiff<any>;
        sessionId?: string | null;
        sessionStateSnapshot?: TLSessionStateSnapshot | null;
    }): Promise<void>;
    storeSnapshot({ schema, snapshot, sessionId, sessionStateSnapshot, }: {
        schema: TLStoreSchema;
        snapshot: SerializedStore<any>;
        sessionId?: string | null;
        sessionStateSnapshot?: TLSessionStateSnapshot | null;
    }): Promise<void>;
    /**
     * Drop all but the most recently updated session state rows. The row for `keepSessionId` is never
     * deleted: it may be an old row that this tab restored its state from and has not rewritten yet,
     * and deleting it would make a later reload fall back to another tab's session state.
     */
    pruneSessions({ keepSessionId }?: {
        keepSessionId?: string;
    }): Promise<void>;
    getAsset(assetId: string): Promise<File | undefined>;
    storeAsset(assetId: string, blob: File): Promise<void>;
    removeAssets(assetId: string[]): Promise<void>;
}
/** @internal */
export declare function getAllIndexDbNames(): string[];
