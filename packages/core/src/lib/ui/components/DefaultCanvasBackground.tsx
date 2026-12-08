import { getPageSlide, useEditor, useValue } from "@draw-editor/editor";

/**
 * Themed canvas background plus the current page's slide sheet.
 *
 * The area outside the slide is dimmed so the 16:9 page reads as a physical
 * sheet. Shapes can still live outside the sheet; the camera is constrained to
 * it separately.
 *
 * @public @react
 */
export function DefaultCanvasBackground() {
	const editor = useEditor();

	const { slide, viewport, index } = useValue(
		"canvas-background",
		() => ({
			slide: getPageSlide(editor.getCurrentPage()),
			viewport: editor.getViewportPageBounds(),
			index: editor.getPages().findIndex((p) => p.id === editor.getCurrentPageId()),
		}),
		[editor],
	);

	return (
		<div className="tl-background" style={{ pointerEvents: "none" }}>
			<svg
				className="tl-slide-background"
				aria-hidden="true"
				viewBox={`${viewport.minX} ${viewport.minY} ${viewport.width} ${viewport.height}`}
				preserveAspectRatio="none"
			>
				<rect
					x={slide.x}
					y={slide.y}
					width={slide.width}
					height={slide.height}
					className="tl-slide-background__sheet"
				/>
				<text
					x={slide.x + slide.width / 2}
					y={slide.y + slide.height / 2}
					className="tl-slide-background__number"
				>
					{Math.max(1, index + 1)}
				</text>
			</svg>
		</div>
	);
}
