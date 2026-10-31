import { TLGeoShape } from '../../../types/editor/index';
import { GeoTypeDefinition } from './getGeoShapePath';
export declare function GeoShapeBody({ shape, shouldScale, forceSolid, strokeColor, strokeWidth: unscaledStrokeWidth, fillColor, patternFillFallbackColor, customGeoTypes, }: {
    shape: TLGeoShape;
    shouldScale: boolean;
    forceSolid: boolean;
    strokeColor: string;
    strokeWidth: number;
    fillColor: string;
    patternFillFallbackColor: string;
    customGeoTypes?: Record<string, GeoTypeDefinition>;
}): import("react").JSX.Element;
