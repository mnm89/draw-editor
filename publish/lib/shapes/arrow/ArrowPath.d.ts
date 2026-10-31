import { TLArrowShape } from '../../../types/editor/index';
import { PathBuilder, PathBuilderOpts } from '../shared/PathBuilder';
import { TLArrowInfo } from './arrow-types';
export declare function getArrowBodyPathBuilder(info: TLArrowInfo): PathBuilder;
export declare function getArrowBodyPath(shape: TLArrowShape, info: TLArrowInfo, opts: PathBuilderOpts): import("react").JSX.Element | null;
export declare function getArrowHandlePath(info: TLArrowInfo, opts: PathBuilderOpts): import("react").JSX.Element | null;
