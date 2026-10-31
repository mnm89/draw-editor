import { SvgExportDef, TLDefaultFillStyle, TLShapeUtilCanvasSvgDef } from '../../../types/editor/index';
/** @public */
export declare function getFillDefForExport(fill: TLDefaultFillStyle): SvgExportDef;
export declare function getFillDefForCanvas(): TLShapeUtilCanvasSvgDef;
export declare function useGetHashPatternZoomName(): (zoom: number, theme: string) => import("../../../types/editor/index").SafeId;
