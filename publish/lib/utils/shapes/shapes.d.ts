import { Editor, ExtractShapeByProps, Geometry2d, TLShape } from '../../../types/editor/index';
/**
 * A shape whose `url` prop holds a link: a geo, note, image, video, or bookmark shape, or a custom
 * shape that follows the same convention.
 *
 * @internal
 */
export type TLShapeWithLink = ExtractShapeByProps<{
    url: string;
}>;
/**
 * Embed shapes are excluded: their `url` is the embedded content's source rather than a link
 * decorating the shape.
 *
 * @internal
 */
export declare function isShapeWithLink(shape: TLShape | null | undefined): shape is TLShapeWithLink;
/**
 * The shape a link would be set on. Both the "Edit link…" action and pasting a url read this, so
 * that the shapes you can put a link on are the same either way.
 *
 * @internal
 */
export declare function getSelectedLinkShape(editor: Editor): TLShapeWithLink | undefined;
/**
 * Return all the text labels in a geometry.
 *
 * @param geometry - The geometry to get the text labels from.
 *
 * @public
 */
export declare function getTextLabels(geometry: Geometry2d): Geometry2d[];
