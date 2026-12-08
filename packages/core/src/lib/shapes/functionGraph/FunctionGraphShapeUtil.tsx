import {
	BaseBoxShapeUtil,
	HTMLContainer,
	TLResizeInfo,
	getColorValue,
	resizeBox,
	useEditor,
	useValue,
} from "@draw-editor/editor";
import {
	TLFunctionGraphShape,
	TLFunctionGraphShapeProps,
	functionGraphShapeProps,
} from "@draw-editor/tlschema";
import { compile } from "mathjs";
import { useMemo, useState } from "react";
import { useReadonly } from "../../ui/hooks/useReadonly";

const COLORS = ["blue", "red", "green", "orange", "violet", "yellow"] as const;

interface Draft {
	expressions: string;
	xMin: string;
	xMax: string;
	yMin: string;
	yMax: string;
}

function FunctionGraph({ shape }: { shape: TLFunctionGraphShape }) {
	const editor = useEditor();
	const isReadonly = useReadonly();
	const [editing, setEditing] = useState(false);
	const [draft, setDraft] = useState<Draft>({
		expressions: "",
		xMin: "",
		xMax: "",
		yMin: "",
		yMax: "",
	});

	const { w, h, expressions, xMin, xMax, yMin, yMax, samples, showGrid, showAxes } = shape.props;
	const colors = useValue(
		"graph colors",
		() => {
			const palette = editor.getCurrentTheme().colors[editor.getColorMode()];
			return { palette, mode: editor.getColorMode() };
		},
		[editor],
	);

	const paths = useMemo(() => {
		const spanX = xMax - xMin || 1;
		const spanY = yMax - yMin || 1;
		return expressions.map((expression) => {
			let compiled;
			try {
				compiled = compile(expression.expr);
			} catch {
				return "";
			}
			const parts: string[] = [];
			let open = false;
			let lastY: number | null = null;
			for (let i = 0; i <= samples; i++) {
				const x = xMin + (i / samples) * spanX;
				let y = NaN;
				try {
					y = Number(compiled.evaluate({ x }));
				} catch {
					y = NaN;
				}
				if (!Number.isFinite(y)) {
					open = false;
					lastY = null;
					continue;
				}
				const sx = ((x - xMin) / spanX) * w;
				const sy = h - ((y - yMin) / spanY) * h;
				const jump = lastY !== null && Math.abs(sy - lastY) > h * 1.5;
				parts.push(`${open && !jump ? "L" : "M"}${sx.toFixed(1)} ${sy.toFixed(1)}`);
				open = true;
				lastY = sy;
			}
			return parts.join(" ");
		});
	}, [expressions, xMin, xMax, yMin, yMax, samples, w, h]);

	const toNumber = (value: string, fallback: number) => {
		const n = Number(value);
		return Number.isFinite(n) ? n : fallback;
	};

	const startEditing = () => {
		if (isReadonly) return;
		setDraft({
			expressions: expressions.map((e) => e.expr).join("\n"),
			xMin: String(xMin),
			xMax: String(xMax),
			yMin: String(yMin),
			yMax: String(yMax),
		});
		setEditing(true);
	};

	const commit = () => {
		setEditing(false);
		const lines = draft.expressions
			.split("\n")
			.map((line, i) => ({ expr: line.trim(), color: COLORS[i % COLORS.length] }))
			.filter((line) => line.expr.length > 0);
		editor.updateShape<TLFunctionGraphShape>({
			id: shape.id,
			type: "function-graph",
			props: {
				expressions: lines,
				xMin: toNumber(draft.xMin, xMin),
				xMax: toNumber(draft.xMax, xMax),
				yMin: toNumber(draft.yMin, yMin),
				yMax: toNumber(draft.yMax, yMax),
			},
		});
	};

	const spanX = xMax - xMin || 1;
	const spanY = yMax - yMin || 1;
	const toScreenX = (x: number) => ((x - xMin) / spanX) * w;
	const toScreenY = (y: number) => h - ((y - yMin) / spanY) * h;

	const stepFor = (span: number) => {
		const rough = span / 8;
		const pow = Math.pow(10, Math.floor(Math.log10(Math.max(rough, 1e-9))));
		const n = rough / pow;
		return (n < 1.5 ? 1 : n < 3.5 ? 2 : 5) * pow;
	};
	const stepX = stepFor(spanX);
	const stepY = stepFor(spanY);

	const gridX: number[] = [];
	for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax; x += stepX) gridX.push(x);
	const gridY: number[] = [];
	for (let y = Math.ceil(yMin / stepY) * stepY; y <= yMax; y += stepY) gridY.push(y);

	const axisColor = "var(--tl-color-text-3)";
	const gridColor = "var(--tl-color-grid)";

	return (
		<HTMLContainer
			style={{ pointerEvents: "all", width: w, height: h, color: "var(--tl-color-text)" }}
			onDoubleClick={startEditing}
		>
			<svg width={w} height={h} style={{ overflow: "hidden", borderRadius: 8 }}>
				<rect width={w} height={h} fill="var(--tl-color-background)" />
				{showGrid && (
					<g stroke={gridColor} strokeWidth={1}>
						{gridX.map((x) => (
							<line key={`gx${x}`} x1={toScreenX(x)} y1={0} x2={toScreenX(x)} y2={h} />
						))}
						{gridY.map((y) => (
							<line key={`gy${y}`} x1={0} y1={toScreenY(y)} x2={w} y2={toScreenY(y)} />
						))}
					</g>
				)}
				{showAxes && (
					<g stroke={axisColor} strokeWidth={1.5}>
						<line x1={0} y1={toScreenY(0)} x2={w} y2={toScreenY(0)} />
						<line x1={toScreenX(0)} y1={0} x2={toScreenX(0)} y2={h} />
					</g>
				)}
				{expressions.map((expression, i) => {
					const color = getColorValue(colors.palette, expression.color, "solid");
					return (
						<path
							key={i}
							d={paths[i]}
							fill="none"
							stroke={color}
							strokeWidth={2.5}
							strokeLinejoin="round"
							strokeLinecap="round"
						/>
					);
				})}
			</svg>
			{editing && (
				<div className="tl-graph-editor" onPointerDown={(e) => e.stopPropagation()}>
					<textarea
						autoFocus
						value={draft.expressions}
						placeholder={"x^2\nsin(x)"}
						onChange={(e) => setDraft({ ...draft, expressions: e.target.value })}
						onKeyDown={(e) => {
							e.stopPropagation();
							if (e.key === "Escape") setEditing(false);
							if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) commit();
						}}
					/>
					<div className="tl-graph-editor__range">
						{(["xMin", "xMax", "yMin", "yMax"] as const).map((key) => (
							<label key={key}>
								<span>{key}</span>
								<input
									type="number"
									value={draft[key]}
									onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
									onKeyDown={(e) => e.stopPropagation()}
								/>
							</label>
						))}
					</div>
					<div className="tl-graph-editor__actions">
						<button type="button" onClick={() => setEditing(false)}>
							Cancel
						</button>
						<button type="button" onClick={commit}>
							Apply
						</button>
					</div>
				</div>
			)}
		</HTMLContainer>
	);
}

/** @public */
export class FunctionGraphShapeUtil extends BaseBoxShapeUtil<TLFunctionGraphShape> {
	static override type = 'function-graph' as const
	static override props = functionGraphShapeProps

	override getDefaultProps(): TLFunctionGraphShapeProps {
		return {
			w: 360,
			h: 300,
			expressions: [{ expr: 'x^2', color: 'blue' }],
			xMin: -5,
			xMax: 5,
			yMin: -5,
			yMax: 5,
			samples: 200,
			showGrid: true,
			showAxes: true,
		}
	}

	override component(shape: TLFunctionGraphShape) {
		return <FunctionGraph shape={shape} />
	}

	override indicator(shape: TLFunctionGraphShape) {
		return <rect width={shape.props.w} height={shape.props.h} rx={8} />
	}

	override getIndicatorPath(shape: TLFunctionGraphShape) {
		const path = new Path2D()
		path.roundRect(0, 0, shape.props.w, shape.props.h, 8)
		return path
	}

	override onResize(shape: TLFunctionGraphShape, info: TLResizeInfo<TLFunctionGraphShape>) {
		return resizeBox(shape, info)
	}
}
