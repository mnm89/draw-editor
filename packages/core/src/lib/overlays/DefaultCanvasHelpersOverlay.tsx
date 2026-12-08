import { DefaultProtractor } from "../ui/components/Protractor/DefaultProtractor";
import { SlideMask } from "../ui/components/SlideMask";
import { DefaultRuler } from "../ui/components/Ruler/DefaultRuler";

/**
 * Canvas instruments rendered above the canvas but below the UI chrome.
 *
 * @public @react
 */
export function DefaultCanvasHelpersOverlay() {
	return (
		<div
			className="tl-canvas-helpers"
			style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}
		>
			<SlideMask />
			<DefaultRuler />
			<DefaultProtractor />
		</div>
	);
}
