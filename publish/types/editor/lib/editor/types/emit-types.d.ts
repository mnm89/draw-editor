import { HistoryEntry } from '../../../../store/index';
import { BoxModel, TLPageId, TLRecord, TLShapeId } from '../../../../tlschema/index';
import { TLEventInfo } from './event-types';
/** @public */
export interface TLEventMap {
    mount: [];
    unmount: [];
    'max-shapes': [{
        name: string;
        pageId: TLPageId;
        count: number;
    }];
    change: [HistoryEntry<TLRecord>];
    update: [];
    crash: [{
        error: unknown;
    }];
    'stop-camera-animation': [];
    'stop-following': [];
    'before-event': [TLEventInfo];
    event: [TLEventInfo];
    tick: [number];
    frame: [number];
    resize: [BoxModel];
    'select-all-text': [{
        shapeId: TLShapeId;
    }];
    'place-caret': [{
        shapeId: TLShapeId;
        point: {
            x: number;
            y: number;
        };
    }];
    'created-shapes': [TLRecord[]];
    'edited-shapes': [TLRecord[]];
    'deleted-shapes': [TLShapeId[]];
    edit: [];
    dispose: [];
}
/** @public */
export type TLEventMapHandler<T extends keyof TLEventMap> = (...args: TLEventMap[T]) => void;
