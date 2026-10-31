import { Computed } from '../../../../state/index';
import { TLBinding, TLShapeId } from '../../../../tlschema/index';
import type { Editor } from '../Editor';
type TLBindingsIndex = Map<TLShapeId, TLBinding[]>;
export declare function bindingsIndex(editor: Editor): Computed<TLBindingsIndex>;
export {};
