import { RecordsDiff, SerializedSchema, UnknownRecord } from '../../../../store/index';
import { TLStore } from '../../../../tlschema/index';
import { LocalIndexedDb } from './LocalIndexedDb';
/**
 * IMPORTANT!!!
 *
 * This is just a quick-n-dirty temporary solution that will be replaced with the remote sync client
 * once it has the db integrated
 */
interface SyncMessage {
    type: 'diff';
    storeId: string;
    changes: RecordsDiff<UnknownRecord>;
    schema: SerializedSchema;
}
interface AnnounceMessage {
    type: 'announce';
    schema: SerializedSchema;
}
type Message = SyncMessage | AnnounceMessage;
/** @internal */
export declare class BroadcastChannelMock {
    onmessage?: (e: MessageEvent) => void;
    constructor(_name: string);
    postMessage(_msg: Message): void;
    close(): void;
}
/** @internal */
export declare class TLLocalSyncClient {
    readonly store: TLStore;
    readonly channel: BroadcastChannel | BroadcastChannelMock;
    private disposables;
    private diffQueue;
    private didDispose;
    private didLoad;
    private shouldDoFullDBWrite;
    private isReloading;
    readonly persistenceKey: string;
    readonly sessionId: string;
    readonly serializedSchema: SerializedSchema;
    private isDebugging;
    private readonly documentTypes;
    private readonly $sessionStateSnapshot;
    /** @internal */
    readonly db: LocalIndexedDb;
    initTime: number;
    private debug;
    constructor(store: TLStore, { persistenceKey, sessionId, onLoad, onLoadError, }: {
        persistenceKey: string;
        sessionId?: string;
        onLoad(self: TLLocalSyncClient): void;
        onLoadError(error: Error): void;
    }, channel?: BroadcastChannel | BroadcastChannelMock);
    private connect;
    close(): void;
    /**
     * Flush queued changes so edits made in the last PERSIST_THROTTLE_MS before unmount aren't lost,
     * then close the db. Never flushes before load (a full write then would wipe the db with an empty
     * store), and only when something is queued: shouldDoFullDBWrite stays true until the first
     * persist, so an unconditional flush would rewrite the whole document on every no-op close.
     */
    private flushAndCloseDb;
    private isPersisting;
    private persistPromise;
    private didLastWriteError;
    private scheduledPersistTimeout;
    /**
     * Schedule a persist. Persists don't happen immediately: they are throttled to avoid writing too
     * often, and will retry if failed.
     *
     * @internal
     */
    private schedulePersist;
    /**
     * Persist to IndexedDB only under certain circumstances:
     *
     * - If we're not already persisting
     * - If we're not reloading the page
     * - And we have something to persist (a full db write scheduled or changes in the diff queue)
     *
     * @internal
     */
    private persistIfNeeded;
    /**
     * Actually persist to IndexedDB. If the write fails, then we'll retry with a full db write after
     * a short delay.
     */
    private doPersist;
}
export {};
