import { Editor, ShapeWithCrop, Vec } from '../../../../../../types/editor/index';
export declare function getTranslateCroppedImageChange(editor: Editor, shape: ShapeWithCrop, delta: Vec): ({
    id: import("../../../../../../types/tlschema/index").TLShapeId;
    type: "image";
    props?: Partial<import("../../../../../../types/tlschema/index").TLImageShapeProps> | undefined;
    meta?: Partial<import("../../../../../../types/utils/index").JsonObject> | undefined;
} & Partial<Omit<import("../../../../../../types/tlschema/index").TLImageShape, "type" | "props" | "id" | "meta">>) | undefined;
