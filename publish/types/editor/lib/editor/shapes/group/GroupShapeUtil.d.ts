import { TLGroupShape } from '../../../../../tlschema/index';
import { Geometry2d } from '../../../primitives/geometry/Geometry2d';
import { ShapeUtil } from '../ShapeUtil';
/** @public */
export declare class GroupShapeUtil extends ShapeUtil<TLGroupShape> {
    static type: 'group';
    static props: import("../../../../../tlschema/index").RecordProps<TLGroupShape>;
    static migrations: import("../../../../../tlschema/index").TLPropsMigrations;
    hideSelectionBoundsFg(shape: TLGroupShape): boolean;
    canBind(): boolean;
    canResize(): boolean;
    canResizeChildren(): boolean;
    getDefaultProps(): TLGroupShape['props'];
    getGeometry(shape: TLGroupShape): Geometry2d;
    component(shape: TLGroupShape): import("react").JSX.Element | null;
    getIndicatorPath(shape: TLGroupShape): Path2D;
    onChildrenChange(group: TLGroupShape): void;
}
