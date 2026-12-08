import { TLGridProps, getPageSlide, modulate, suffixSafeId, useEditor, useUniqueSafeId, useValue } from "@draw-editor/editor";

/**
 * Canvas grid painted from the current page's canvas helper settings.
 *
 * Lines are drawn in screen space using SVG patterns driven by the camera so
 * they stay a constant pixel thickness at any zoom. This replaces the default
 * dot grid; the per-page preset decides what (if anything) is painted.
 *
 * @public @react
 */
export function CanvasGrid({ x, y, z, size }: TLGridProps) {
	const editor = useEditor();
	const uid = useUniqueSafeId("canvas-grid");
	const dotId = suffixSafeId(uid, "dot");
	const linedId = suffixSafeId(uid, "lined");
	const minorId = suffixSafeId(uid, "minor");
	const majorId = suffixSafeId(uid, "major");
	const clipId = suffixSafeId(uid, "clip");

	const { preset, showAxes, viewport, slide } = useValue(
		"canvas-grid",
		() => {
			const page = editor.getCurrentPage();
			const meta = page.meta as any;
			return {
				preset: (meta?.canvasHelpers?.gridPreset ?? "none") as string,
				showAxes: Boolean(meta?.canvasHelpers?.showAxes),
				viewport: editor.getViewportScreenBounds(),
				slide: getPageSlide(page),
			};
		},
		[editor],
	);

	if (preset === "none" && !showAxes) return null;

	const step = Math.max(4, size);
	const majorStep = step * 5;
	const minorOpacity = z < 0.35 ? modulate(z, [0.1, 0.35], [0, 1]) : 1;

	const s = step * z;
	const majorS = majorStep * z;
	const xo = 0.5 + x * z;
	const yo = 0.5 + y * z;
	const gxo = xo > 0 ? xo % s : s + (xo % s);
	const gyo = yo > 0 ? yo % s : s + (yo % s);
	const majorGxo = xo > 0 ? xo % majorS : majorS + (xo % majorS);
	const majorGyo = yo > 0 ? yo % majorS : majorS + (yo % majorS);

	const hasGrid = preset === "grid" || preset === "coordinate";
	const hasLines = preset === "lined" || hasGrid;

	const stroke = "var(--tl-color-grid)";

	return (
		<svg
			className="tl-grid tl-canvas-grid"
			version="1.1"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			viewBox={`0 0 ${viewport.width} ${viewport.height}`}
			preserveAspectRatio="none"
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				pointerEvents: "none",
			}}
		>
			<defs>
				<clipPath id={clipId}>
					<rect
						x={(slide.x + x) * z}
						y={(slide.y + y) * z}
						width={slide.width * z}
						height={slide.height * z}
					/>
				</clipPath>
				{preset === "dot" && (
					<pattern
						id={dotId}
						width={s}
						height={s}
						patternUnits="userSpaceOnUse"
					>
						<circle
							cx={gxo}
							cy={gyo}
							r={1.4}
							style={{ fill: stroke, opacity: minorOpacity }}
						/>
					</pattern>
				)}
				{preset === "lined" && (
					<pattern
						id={linedId}
						width="100%"
						height={s}
						patternUnits="userSpaceOnUse"
					>
						<line
							x1={0}
							y1={gyo}
							x2="100%"
							y2={gyo}
							stroke={stroke}
							strokeWidth={1}
							opacity={minorOpacity}
						/>
					</pattern>
				)}
				{hasGrid && (
					<pattern
						id={minorId}
						width={s}
						height={s}
						patternUnits="userSpaceOnUse"
					>
						<line
							x1={gxo}
							y1={0}
							x2={gxo}
							y2={s}
							stroke={stroke}
							strokeWidth={1}
							opacity={minorOpacity}
						/>
						<line
							x1={0}
							y1={gyo}
							x2={s}
							y2={gyo}
							stroke={stroke}
							strokeWidth={1}
							opacity={minorOpacity}
						/>
					</pattern>
				)}
				{hasGrid && (
					<pattern
						id={majorId}
						width={majorS}
						height={majorS}
						patternUnits="userSpaceOnUse"
					>
						<line
							x1={majorGxo}
							y1={0}
							x2={majorGxo}
							y2={majorS}
							stroke={stroke}
							strokeWidth={1.5}
							opacity={0.5}
						/>
						<line
							x1={0}
							y1={majorGyo}
							x2={majorS}
							y2={majorGyo}
							stroke={stroke}
							strokeWidth={1.5}
							opacity={0.5}
						/>
					</pattern>
				)}
			</defs>

			<g clipPath={`url(#${clipId})`}>
				{preset === "dot" && <rect width="100%" height="100%" fill={`url(#${dotId})`} />}
				{preset === "lined" && <rect width="100%" height="100%" fill={`url(#${linedId})`} />}
				{hasGrid && <rect width="100%" height="100%" fill={`url(#${minorId})`} />}
				{hasGrid && <rect width="100%" height="100%" fill={`url(#${majorId})`} />}
			</g>

			{(showAxes || preset === "coordinate") && (
				<>
					<line
						x1={0}
						y1={yo}
						x2={viewport.width}
						y2={yo}
						stroke="var(--tl-color-text-1)"
						strokeWidth={1.5}
						opacity={0.7}
					/>
					<line
						x1={xo}
						y1={0}
						x2={xo}
						y2={viewport.height}
						stroke="var(--tl-color-text-1)"
						strokeWidth={1.5}
						opacity={0.7}
					/>
				</>
			)}
		</svg>
	);
}
