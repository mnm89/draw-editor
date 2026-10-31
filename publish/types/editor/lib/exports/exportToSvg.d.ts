import { TLShapeId } from '../../../tlschema/index';
import type { Editor } from '../editor/Editor';
import { TLSvgExportOptions } from '../editor/types/misc-types';
export declare function exportToSvg(editor: Editor, shapeIds: TLShapeId[], opts?: TLSvgExportOptions): Promise<{
    svg: SVGSVGElement;
    width: number;
    height: number;
    trimPadding: number;
} | undefined>;
