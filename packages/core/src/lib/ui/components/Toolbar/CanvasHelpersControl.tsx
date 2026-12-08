import {
	CanvasGridPreset,
	DEFAULT_PAGE_HELPERS,
	DEFAULT_USER_CANVAS_PREFS,
	SLIDE_PRESETS,
	SlidePreset,
	applySlidePreset,
	clampGridSize,
	fitSlide,
	getPageHelpers,
	getPageSlide,
	setPageHelpers,
	useEditor,
	useValue,
} from "@draw-editor/editor";
import { useCanvasHelperPrefs } from "../../hooks/useCanvasHelperPrefs";
import { useReadonly } from "../../hooks/useReadonly";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import { TldrawUiButton } from "../primitives/Button/TldrawUiButton";
import { TldrawUiButtonIcon } from "../primitives/Button/TldrawUiButtonIcon";
import { TldrawUiToolbarButton } from "../primitives/TldrawUiToolbar";
import { TldrawUiInput } from "../primitives/TldrawUiInput";
import {
	TldrawUiPopover,
	TldrawUiPopoverContent,
	TldrawUiPopoverTrigger,
} from "../primitives/TldrawUiPopover";
import {
	TldrawUiSelect,
	TldrawUiSelectContent,
	TldrawUiSelectItem,
	TldrawUiSelectTrigger,
	TldrawUiSelectValue,
} from "../primitives/TldrawUiSelect";

const PRESET_ICONS: Record<CanvasGridPreset, "grid-none" | "grid-lined" | "grid" | "grid-dot" | "grid-coordinate"> = {
	none: "grid-none",
	lined: "grid-lined",
	grid: "grid",
	dot: "grid-dot",
	coordinate: "grid-coordinate",
};

const PRESETS: CanvasGridPreset[] = ["none", "lined", "grid", "dot", "coordinate"];

/**
 * Toolbar control for grid presets, snapping, rulers and the protractor.
 *
 * @public @react
 */
export function CanvasHelpersControl() {
	const editor = useEditor();
	const msg = useTranslation();
	const isReadonly = useReadonly();
	const [prefs, updatePrefs] = useCanvasHelperPrefs();

	const helpers = useValue(
		"canvas-helpers-control",
		() => getPageHelpers(editor.getCurrentPage()),
		[editor],
	);
	const slide = useValue("canvas-helpers-slide", () => getPageSlide(editor.getCurrentPage()), [
		editor,
	]);
	const slidePreset: SlidePreset =
		(Object.keys(SLIDE_PRESETS) as SlidePreset[]).find(
			(key) =>
				SLIDE_PRESETS[key].width === slide.width && SLIDE_PRESETS[key].height === slide.height,
		) ?? "16:9";

	const toggleProtractor = () => {
		if (helpers.protractor) {
			setPageHelpers(editor, { protractor: null });
		} else {
			const center = editor.getViewportPageBounds().center;
			setPageHelpers(editor, { protractor: { x: center.x, y: center.y, rotation: 0 } });
		}
	};

	const reset = () => {
		setPageHelpers(editor, { ...DEFAULT_PAGE_HELPERS });
		updatePrefs({ ...DEFAULT_USER_CANVAS_PREFS });
	};

	return (
		<TldrawUiPopover id="canvas-helpers">
			<TldrawUiPopoverTrigger>
				<TldrawUiToolbarButton
					type="tool"
					isActive={helpers.gridPreset !== "none" || prefs.showRulers || !!helpers.protractor}
					tooltip={msg("canvas-helpers.title")}
					aria-label={msg("canvas-helpers.title")}
					data-testid="canvas-helpers.button"
				>
					<TldrawUiButtonIcon icon={PRESET_ICONS[helpers.gridPreset]} />
				</TldrawUiToolbarButton>
			</TldrawUiPopoverTrigger>
			<TldrawUiPopoverContent side="top" align="center" autoFocusFirstButton={false}>
				<div className="tlui-canvas-helpers">
					<div className="tlui-canvas-helpers__title">{msg("canvas-helpers.title")}</div>
					<div className="tlui-canvas-helpers__row">
						<span className="tlui-canvas-helpers__label">{msg("canvas-helpers.slide-size")}</span>
						<TldrawUiSelect
							id="canvas-helpers-slide-size"
							value={slidePreset}
							onValueChange={(value) => {
								applySlidePreset(editor, value as SlidePreset);
								fitSlide(editor);
							}}
						>
							<TldrawUiSelectTrigger>
								<TldrawUiSelectValue>{slidePreset}</TldrawUiSelectValue>
							</TldrawUiSelectTrigger>
							<TldrawUiSelectContent>
								{(Object.keys(SLIDE_PRESETS) as SlidePreset[]).map((preset) => (
									<TldrawUiSelectItem key={preset} value={preset} label={preset} />
								))}
							</TldrawUiSelectContent>
						</TldrawUiSelect>
					</div>

					<div className="tlui-canvas-helpers__row">
						<span className="tlui-canvas-helpers__label">{msg("canvas-helpers.grid-style")}</span>
						<TldrawUiSelect
							id="canvas-helpers-preset"
							value={helpers.gridPreset}
							onValueChange={(value) =>
								setPageHelpers(editor, { gridPreset: value as CanvasGridPreset })
							}
						>
							<TldrawUiSelectTrigger>
								<TldrawUiSelectValue icon={PRESET_ICONS[helpers.gridPreset]}>
									{msg(`canvas-helpers.preset.${helpers.gridPreset}`)}
								</TldrawUiSelectValue>
							</TldrawUiSelectTrigger>
							<TldrawUiSelectContent>
								{PRESETS.map((preset) => (
									<TldrawUiSelectItem
										key={preset}
										value={preset}
										icon={PRESET_ICONS[preset]}
										label={msg(`canvas-helpers.preset.${preset}`)}
									/>
								))}
							</TldrawUiSelectContent>
						</TldrawUiSelect>
					</div>

					<div className="tlui-canvas-helpers__row">
						<span className="tlui-canvas-helpers__label">{msg("canvas-helpers.grid-size")}</span>
						<TldrawUiInput
							value={String(helpers.gridSize)}
							aria-label={msg("canvas-helpers.grid-size")}
							onComplete={(value) =>
								setPageHelpers(editor, { gridSize: clampGridSize(Number(value)) })
							}
						/>
					</div>

					<div className="tlui-canvas-helpers__toggles">
						<TldrawUiButton
							type="icon"
							isActive={helpers.snapToGrid}
							disabled={isReadonly}
							tooltip={msg("canvas-helpers.snap")}
							aria-label={msg("canvas-helpers.snap")}
							onClick={() => setPageHelpers(editor, { snapToGrid: !helpers.snapToGrid })}
						>
							<TldrawUiButtonIcon icon="magnet" />
						</TldrawUiButton>
						<TldrawUiButton
							type="icon"
							isActive={helpers.showAxes || helpers.gridPreset === "coordinate"}
							tooltip={msg("canvas-helpers.axes")}
							aria-label={msg("canvas-helpers.axes")}
							onClick={() => setPageHelpers(editor, { showAxes: !helpers.showAxes })}
						>
							<TldrawUiButtonIcon icon="grid-coordinate" />
						</TldrawUiButton>
						<TldrawUiButton
							type="icon"
							isActive={prefs.showRulers}
							tooltip={msg("canvas-helpers.rulers")}
							aria-label={msg("canvas-helpers.rulers")}
							onClick={() => updatePrefs({ showRulers: !prefs.showRulers })}
						>
							<TldrawUiButtonIcon icon="ruler" />
						</TldrawUiButton>
						<TldrawUiButton
							type="icon"
							isActive={!!helpers.protractor}
							tooltip={msg("canvas-helpers.protractor")}
							aria-label={msg("canvas-helpers.protractor")}
							onClick={toggleProtractor}
						>
							<TldrawUiButtonIcon icon="protractor" />
						</TldrawUiButton>
					</div>

					{prefs.showRulers && (
						<div className="tlui-canvas-helpers__row">
							<span className="tlui-canvas-helpers__label">{msg("canvas-helpers.units")}</span>
							<TldrawUiSelect
								id="canvas-helpers-units"
								value={prefs.rulerUnits}
								onValueChange={(value) => updatePrefs({ rulerUnits: value as "px" | "cm" })}
							>
								<TldrawUiSelectTrigger>
									<TldrawUiSelectValue>
										{prefs.rulerUnits === "cm" ? "cm" : "px"}
									</TldrawUiSelectValue>
								</TldrawUiSelectTrigger>
								<TldrawUiSelectContent>
									<TldrawUiSelectItem value="px" label="px" />
									<TldrawUiSelectItem value="cm" label="cm" />
								</TldrawUiSelectContent>
							</TldrawUiSelect>
						</div>
					)}

					{prefs.showRulers && (
						<div className="tlui-canvas-helpers__row">
							<span className="tlui-canvas-helpers__label">{msg("canvas-helpers.origin")}</span>
							<TldrawUiSelect
								id="canvas-helpers-origin"
								value={prefs.rulerOrigin}
								onValueChange={(value) =>
									updatePrefs({ rulerOrigin: value as "page-origin" | "slide-topleft" })
								}
							>
								<TldrawUiSelectTrigger>
									<TldrawUiSelectValue>
										{msg(
											prefs.rulerOrigin === "slide-topleft"
												? "canvas-helpers.origin.slide"
												: "canvas-helpers.origin.page",
										)}
									</TldrawUiSelectValue>
								</TldrawUiSelectTrigger>
								<TldrawUiSelectContent>
									<TldrawUiSelectItem
										value="page-origin"
										label={msg("canvas-helpers.origin.page")}
									/>
									<TldrawUiSelectItem
										value="slide-topleft"
										label={msg("canvas-helpers.origin.slide")}
									/>
								</TldrawUiSelectContent>
							</TldrawUiSelect>
						</div>
					)}

					<TldrawUiButton type="menu" onClick={reset} data-testid="canvas-helpers.reset">
						<TldrawUiButtonIcon icon="reset-zoom" />
						<span className="tlui-button__label">{msg("canvas-helpers.reset")}</span>
					</TldrawUiButton>
				</div>
			</TldrawUiPopoverContent>
		</TldrawUiPopover>
	);
}
