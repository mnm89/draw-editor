import { getPageHelpers, setPageHelpers, useEditor, useValue } from "@draw-editor/editor";
import { useRef } from "react";
import { useReadonly } from "../../hooks/useReadonly";

const WIDTH = 280;
const HEIGHT = 150;
const PIVOT_X = WIDTH / 2;
const PIVOT_Y = HEIGHT - 10;
const RADIUS = 130;

function snapDegrees(value: number, fine: boolean) {
	const step = fine ? 1 : 15;
	return Math.round(value / step) * step;
}

/**
 * Draggable, rotatable protractor stored on the current page.
 *
 * @public @react
 */
export function DefaultProtractor() {
	const editor = useEditor();
	const isReadonly = useReadonly();
	const dragging = useRef(false);

	const data = useValue(
		"protractor",
		() => {
			const helpers = getPageHelpers(editor.getCurrentPage());
			const protractor = helpers.protractor;
			if (!protractor) return { protractor: null, screen: null, z: 1 };
			return {
				protractor,
				screen: editor.pageToScreen(protractor),
				z: editor.getZoomLevel(),
			};
		},
		[editor],
	);

	const { protractor, screen, z } = data;
	if (!protractor || !screen) return null;

	const apply = (patch: Partial<typeof protractor>) => {
		setPageHelpers(editor, { protractor: { ...protractor, ...patch } });
	};

	const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
		if (isReadonly) return;
		e.stopPropagation();
		e.preventDefault();
		const target = e.currentTarget;
		target.setPointerCapture(e.pointerId);
		dragging.current = true;

		const startClientX = e.clientX;
		const startClientY = e.clientY;
		const startX = protractor.x;
		const startY = protractor.y;
		const startRotation = protractor.rotation;
		const pivotX = screen.x;
		const pivotY = screen.y;
		const rotateMode = e.shiftKey || e.altKey;

		const onMove = (moveEvent: PointerEvent) => {
			if (!dragging.current) return;
			if (rotateMode) {
				const deg =
					(Math.atan2(moveEvent.clientY - pivotY, moveEvent.clientX - pivotX) * 180) /
					Math.PI;
				apply({ rotation: snapDegrees(deg, moveEvent.shiftKey) });
			} else {
				const scale = editor.getZoomLevel();
				apply({
					x: startX + (moveEvent.clientX - startClientX) / scale,
					y: startY + (moveEvent.clientY - startClientY) / scale,
				});
			}
		};

		const onUp = (upEvent: PointerEvent) => {
			dragging.current = false;
			target.releasePointerCapture?.(upEvent.pointerId);
			target.removeEventListener("pointermove", onMove);
			target.removeEventListener("pointerup", onUp);
			target.removeEventListener("pointercancel", onUp);
		};

		target.addEventListener("pointermove", onMove);
		target.addEventListener("pointerup", onUp);
		target.addEventListener("pointercancel", onUp);
	};

	const rotate = (delta: number) => apply({ rotation: protractor.rotation + delta });

	return (
		<div
			className="tl-protractor"
			style={{
				position: "absolute",
				left: screen.x,
				top: screen.y,
				width: WIDTH,
				height: HEIGHT,
				transform: `translate(${-PIVOT_X}px, ${-PIVOT_Y}px) scale(${z}) rotate(${protractor.rotation}deg)`,
				transformOrigin: `${PIVOT_X}px ${PIVOT_Y}px`,
				pointerEvents: "auto",
				cursor: isReadonly ? "default" : "grab",
			}}
			onDoubleClick={() => !isReadonly && apply({ rotation: 0 })}
		>
			<svg
				width={WIDTH}
				height={HEIGHT}
				onPointerDown={handlePointerDown}
				style={{ touchAction: "none", overflow: "visible" }}
			>
				<path
					d={`M ${PIVOT_X - RADIUS} ${PIVOT_Y} A ${RADIUS} ${RADIUS} 0 0 1 ${PIVOT_X + RADIUS} ${PIVOT_Y} Z`}
					className="tl-protractor__body"
				/>
				{Array.from({ length: 37 }, (_, i) => {
					const deg = i * 5;
					const rad = (deg * Math.PI) / 180;
					const long = deg % 30 === 0;
					const mid = deg % 10 === 0;
					const inner = long ? RADIUS - 22 : mid ? RADIUS - 14 : RADIUS - 8;
					const x1 = PIVOT_X - Math.cos(rad) * inner;
					const y1 = PIVOT_Y - Math.sin(rad) * inner;
					const x2 = PIVOT_X - Math.cos(rad) * RADIUS;
					const y2 = PIVOT_Y - Math.sin(rad) * RADIUS;
					return (
						<g key={deg}>
							<line
								x1={x1}
								y1={y1}
								x2={x2}
								y2={y2}
								className="tl-protractor__tick"
								strokeWidth={long ? 1.4 : 1}
							/>
							{long && (
								<text
									x={PIVOT_X - Math.cos(rad) * (RADIUS - 34)}
									y={PIVOT_Y - Math.sin(rad) * (RADIUS - 34)}
									className="tl-protractor__label"
									textAnchor="middle"
									dominantBaseline="middle"
								>
									{deg}
								</text>
							)}
						</g>
					);
				})}
				<line
					x1={PIVOT_X}
					y1={PIVOT_Y}
					x2={PIVOT_X - RADIUS}
					y2={PIVOT_Y}
					className="tl-protractor__edge"
				/>
				<circle cx={PIVOT_X} cy={PIVOT_Y} r={4} className="tl-protractor__pivot" />
				<circle cx={PIVOT_X} cy={PIVOT_Y} r={RADIUS} fill="none" className="tl-protractor__arc" />
			</svg>

			<div className="tl-protractor__readout">
				{Math.round(protractor.rotation)}° · {(protractor.rotation * Math.PI / 180).toFixed(2)} rad
			</div>
			{!isReadonly && (
				<div className="tl-protractor__nudge">
					<button type="button" onClick={() => rotate(-15)} aria-label="Rotate left">
						−
					</button>
					<button type="button" onClick={() => rotate(15)} aria-label="Rotate right">
						+
					</button>
				</div>
			)}
		</div>
	);
}
