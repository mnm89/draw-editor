import { BoxModel, TLDefaultHorizontalAlignStyle } from '../../../types/editor/index';
export declare function getLegacyOffsetX(align: TLDefaultHorizontalAlignStyle | string, padding: number, spans: {
    text: string;
    box: BoxModel;
}[], totalWidth: number): number | undefined;
export declare function isLegacyAlign(align: TLDefaultHorizontalAlignStyle | string): boolean;
