import {
	BaseBoxShapeUtil,
	HTMLContainer,
	getColorValue,
	TLResizeInfo,
	resizeBox,
	useEditor,
	useValue,
} from "@draw-editor/editor";
import { TLEquationShape, TLEquationShapeProps, equationShapeProps } from "@draw-editor/tlschema";
import katex from "katex";
import { useMemo, useState } from "react";
import { useReadonly } from "../../ui/hooks/useReadonly";

const FONT_SIZES = { s: 18, m: 26, l: 36, xl: 48 } as const;

function Equation({ shape }: { shape: TLEquationShape }) {
	const editor = useEditor();
	const isReadonly = useReadonly();
	const [editing, setEditing] = useState(false);
	const [draft, setDraft] = useState(shape.props.latex);

	const color = useValue(
		"equation color",
		() =>
			getColorValue(
				editor.getCurrentTheme().colors[editor.getColorMode()],
				shape.props.color,
				"solid",
			),
		[editor, shape.props.color],
	);
	const scale = shape.props.w / 240;
	const html = useMemo(() => {
		try {
			return katex.renderToString(shape.props.latex || "\\text{Eq.}", {
				throwOnError: false,
				displayMode: true,
				strict: false,
				trust: true,
			});
		} catch {
			return "";
		}
	}, [shape.props.latex]);

	const commit = () => {
		setEditing(false);
		if (draft !== shape.props.latex) {
			editor.updateShape<TLEquationShape>({
				id: shape.id,
				type: "equation",
				props: { latex: draft },
			});
		}
	};

	const justify =
		shape.props.align === "start" ? "flex-start" : shape.props.align === "end" ? "flex-end" : "center";

	return (
		<HTMLContainer
			style={{
				pointerEvents: "all",
				display: "flex",
				alignItems: "center",
				justifyContent: justify,
				padding: 8,
				fontSize: FONT_SIZES[shape.props.size] * scale,
				color,
			}}
			onDoubleClick={() => {
				if (isReadonly) return;
				setDraft(shape.props.latex);
				setEditing(true);
			}}
		>
			{editing ? (
				<textarea
					autoFocus
					value={draft}
					placeholder="\\frac{a}{b}"
					className="tl-equation-input"
					onChange={(e) => setDraft(e.target.value)}
					onBlur={commit}
					onPointerDown={(e) => e.stopPropagation()}
					onKeyDown={(e) => {
						e.stopPropagation();
						if (e.key === "Escape") setEditing(false);
						if (e.key === "Enter" && !e.shiftKey) commit();
					}}
				/>
			) : (
				<div className="tl-equation-body" dangerouslySetInnerHTML={{ __html: html }} />
			)}
		</HTMLContainer>
	);
}

/** @public */
export class EquationShapeUtil extends BaseBoxShapeUtil<TLEquationShape> {
	static override type = 'equation' as const
	static override props = equationShapeProps

	override getDefaultProps(): TLEquationShapeProps {
		return {
			w: 240,
			h: 120,
			latex: '',
			color: 'black',
			size: 'm',
			align: 'middle',
		}
	}

	override component(shape: TLEquationShape) {
		return <Equation shape={shape} />
	}

	override indicator(shape: TLEquationShape) {
		return <rect width={shape.props.w} height={shape.props.h} rx={8} />
	}

	override getIndicatorPath(shape: TLEquationShape) {
		const path = new Path2D()
		path.roundRect(0, 0, shape.props.w, shape.props.h, 8)
		return path
	}

	override onResize(shape: TLEquationShape, info: TLResizeInfo<TLEquationShape>) {
		return resizeBox(shape, info)
	}
}
