import { getPageSlide, useEditor, useValue } from "@draw-editor/editor";

/**
 * Masks everything outside the current slide, painted above the shapes so
 * drawing outside the sheet is hidden. This is what makes the canvas read as a
 * fixed slide instead of an infinite board.
 *
 * @public @react
 */
export function SlideMask() {
	const editor = useEditor();

	const { rect, viewport } = useValue(
		"slide-mask",
		() => {
			const slide = getPageSlide(editor.getCurrentPage());
			const a = editor.pageToScreen({ x: slide.x, y: slide.y });
			const b = editor.pageToScreen({ x: slide.x + slide.width, y: slide.y + slide.height });
			return {
				rect: {
					x: Math.min(a.x, b.x),
					y: Math.min(a.y, b.y),
					w: Math.abs(b.x - a.x),
					h: Math.abs(b.y - a.y),
				},
				viewport: editor.getViewportScreenBounds(),
			};
		},
		[editor],
	);

	const { x, y, w, h } = rect;
	const width = viewport.width;
	const height = viewport.height;

	return (
		<svg
			className="tl-slide-mask"
			aria-hidden="true"
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				pointerEvents: "none",
			}}
			viewBox={`0 0 ${width} ${height}`}
			preserveAspectRatio="none"
		>
			<path
				className="tl-slide-mask__dim"
				fillRule="evenodd"
				d={`M0 0 H${width} V${height} H0 Z M${x} ${y} H${x + w} V${y + h} H${x} Z`}
			/>
			<rect className="tl-slide-mask__border" x={x} y={y} width={w} height={h} />
		</svg>
	);
}
