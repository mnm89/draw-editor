import { TLExportType, TLShapeId } from '../../../types/editor/index';
/** @public */
export declare function useExportAs(): (ids: TLShapeId[], opts?: {
    format?: TLExportType;
    name?: string;
    scale?: number;
}) => void;
