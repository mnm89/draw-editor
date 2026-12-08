import { useEditor, useValue } from "@draw-editor/editor";
import { useCanvasHelperPrefs } from "../../hooks/useCanvasHelperPrefs";

const RULER_SIZE = 22;
const TARGET_TICK_PX = 90;
const PX_PER_CM = 96 / 2.54;

function niceStep(targetPageUnits: number) {
	const pow = Math.pow(10, Math.floor(Math.log10(Math.max(targetPageUnits, 1e-9))));
	const n = targetPageUnits / pow;
	const mult = n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10;
	return mult * pow;
}

function formatValue(value: number, units: "px" | "cm") {
	if (units === "cm") {
		const cm = value / PX_PER_CM;
		return Math.abs(cm) >= 10 ? String(Math.round(cm)) : cm.toFixed(1);
	}
	return String(Math.round(value));
}

/**
 * Viewport ruler drawn over the canvas. Ticks follow the camera and are labelled
 * in page coordinates, so they stay truthful while panning and zooming.
 *
 * @public @react
 */
export function DefaultRuler() {
	const editor = useEditor();
	const [prefs] = useCanvasHelperPrefs();

	const data = useValue(
		"ruler",
		() => {
			const viewport = editor.getViewportScreenBounds();
			const camera = editor.getCamera();
			const selection = editor.getSelectionPageBounds();
			const meta = editor.getCurrentPage().meta as any;
			const slide = meta?.slide as { x?: number; y?: number } | undefined;
			return {
				viewport,
				camera,
				selection,
				originX: prefs.rulerOrigin === "slide-topleft" ? (slide?.x ?? 0) : 0,
				originY: prefs.rulerOrigin === "slide-topleft" ? (slide?.y ?? 0) : 0,
				isFocusMode: editor.getInstanceState().isFocusMode,
				cursor: editor.inputs.currentScreenPoint,
			};
		},
		[editor, prefs.rulerOrigin, prefs.rulerUnits],
	);

	if (!prefs.showRulers || data.isFocusMode) return null;

	const { viewport, camera, selection } = data;
	const z = camera.z || 1;
	const stepPage = niceStep(TARGET_TICK_PX / z);

	const screenXToPage = (screenX: number) => screenX / z - camera.x;
	const screenYToPage = (screenY: number) => screenY / z - camera.y;
	const pageXToScreen = (pageX: number) => (pageX + camera.x) * z;
	const pageYToScreen = (pageY: number) => (pageY + camera.y) * z;

	const startPageX = screenXToPage(0);
	const endPageX = screenXToPage(viewport.width);
	const startPageY = screenYToPage(RULER_SIZE);
	const endPageY = screenYToPage(viewport.height);

	const firstX = Math.ceil((startPageX - data.originX) / stepPage) * stepPage + data.originX;
	const firstY = Math.ceil((startPageY - data.originY) / stepPage) * stepPage + data.originY;

	const ticksX: number[] = [];
	for (let x = firstX; x <= endPageX; x += stepPage) ticksX.push(x);
	const ticksY: number[] = [];
	for (let y = firstY; y <= endPageY; y += stepPage) ticksY.push(y);

	const selectionX = selection
		? [pageXToScreen(selection.minX - data.originX), pageXToScreen(selection.maxX - data.originX)]
		: null;
	const selectionY = selection
		? [pageYToScreen(selection.minY - data.originY), pageYToScreen(selection.maxY - data.originY)]
		: null;

	return (
		<div
			className="tl-canvas-ruler"
			style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
			aria-hidden="true"
		>
			<svg width={viewport.width} height={RULER_SIZE} style={{ position: "absolute", top: 0, left: 0 }}>
				{ticksX.map((pageX) => {
					const screenX = pageXToScreen(pageX);
					const major = Math.abs(Math.round((pageX - data.originX) / stepPage)) % 2 === 0;
					return (
						<g key={`rx-${pageX}`}>
							<line
								x1={screenX}
								y1={major ? 9 : 14}
								x2={screenX}
								y2={RULER_SIZE}
								stroke="var(--tl-color-text-3)"
								strokeWidth={1}
							/>
							{major && (
								<text x={screenX + 3} y={10} className="tl-canvas-ruler__label">
									{formatValue(pageX - data.originX, prefs.rulerUnits)}
								</text>
							)}
						</g>
					);
				})}
				{selectionX && (
					<rect
						x={Math.min(selectionX[0], selectionX[1])}
						y={0}
						width={Math.abs(selectionX[1] - selectionX[0])}
						height={RULER_SIZE}
						className="tl-canvas-ruler__selection"
					/>
				)}
				<line
					x1={data.cursor.x}
					y1={0}
					x2={data.cursor.x}
					y2={RULER_SIZE}
					className="tl-canvas-ruler__cursor"
				/>
			</svg>

			<svg
				width={RULER_SIZE}
				height={viewport.height - RULER_SIZE}
				style={{ position: "absolute", top: RULER_SIZE, left: 0 }}
			>
				{ticksY.map((pageY) => {
					const screenY = pageYToScreen(pageY) - RULER_SIZE;
					const major = Math.abs(Math.round((pageY - data.originY) / stepPage)) % 2 === 0;
					return (
						<g key={`ry-${pageY}`}>
							<line
								x1={major ? 9 : 14}
								y1={screenY}
								x2={RULER_SIZE}
								y2={screenY}
								stroke="var(--tl-color-text-3)"
								strokeWidth={1}
							/>
							{major && (
								<text
									x={10}
									y={screenY - 2}
									className="tl-canvas-ruler__label"
									transform={`rotate(-90 10 ${screenY - 2})`}
								>
									{formatValue(pageY - data.originY, prefs.rulerUnits)}
								</text>
							)}
						</g>
					);
				})}
				{selectionY && (
					<rect
						x={0}
						y={Math.min(selectionY[0], selectionY[1]) - RULER_SIZE}
						width={RULER_SIZE}
						height={Math.abs(selectionY[1] - selectionY[0])}
						className="tl-canvas-ruler__selection"
					/>
				)}
				<line
					x1={0}
					y1={data.cursor.y - RULER_SIZE}
					x2={RULER_SIZE}
					y2={data.cursor.y - RULER_SIZE}
					className="tl-canvas-ruler__cursor"
				/>
			</svg>

			<div className="tl-canvas-ruler__corner" style={{ width: RULER_SIZE, height: RULER_SIZE }} />
		</div>
	);
}
