import type { TLPage, TLPageId } from "@draw-editor/tlschema";
import type { Editor } from "./editor/Editor";

/** The visual preset painted behind the shapes on a page. */
export type CanvasGridPreset = "none" | "lined" | "grid" | "dot" | "coordinate";

/** A protractor placed on the page, in page coordinates. */
export interface CanvasProtractor {
	x: number;
	y: number;
	/** Rotation in degrees, clockwise. */
	rotation: number;
}

/** Per-page canvas helper settings, stored in `page.meta.canvasHelpers`. */
export interface PageHelperSettings {
	gridPreset: CanvasGridPreset;
	gridSize: number;
	snapToGrid: boolean;
	showAxes: boolean;
	protractor: CanvasProtractor | null;
}

/** Per-user canvas helper settings, stored in local storage. */
export interface UserCanvasPrefs {
	showRulers: boolean;
	rulerOrigin: "page-origin" | "slide-topleft";
	rulerUnits: "px" | "cm";
}

export const DEFAULT_PAGE_HELPERS: PageHelperSettings = {
	gridPreset: "none",
	gridSize: 40,
	snapToGrid: false,
	showAxes: false,
	protractor: null,
};

export const DEFAULT_USER_CANVAS_PREFS: UserCanvasPrefs = {
	showRulers: false,
	rulerOrigin: "page-origin",
	rulerUnits: "px",
};

const GRID_PRESETS: readonly CanvasGridPreset[] = [
	"none",
	"lined",
	"grid",
	"dot",
	"coordinate",
];

export function isCanvasGridPreset(value: unknown): value is CanvasGridPreset {
	return typeof value === "string" && GRID_PRESETS.includes(value as CanvasGridPreset);
}

function readMeta(page: TLPage | undefined): Record<string, unknown> {
	const raw = page?.meta?.canvasHelpers;
	return raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
}

/** Read normalized helper settings for a page, filling in defaults. */
export function getPageHelpers(page: TLPage | undefined): PageHelperSettings {
	const raw = readMeta(page);
	const preset = isCanvasGridPreset(raw.gridPreset)
		? raw.gridPreset
		: DEFAULT_PAGE_HELPERS.gridPreset;
	const protractor = raw.protractor;
	return {
		gridPreset: preset,
		gridSize: clampGridSize(raw.gridSize),
		snapToGrid:
			typeof raw.snapToGrid === "boolean"
				? raw.snapToGrid
				: DEFAULT_PAGE_HELPERS.snapToGrid,
		showAxes:
			typeof raw.showAxes === "boolean" ? raw.showAxes : DEFAULT_PAGE_HELPERS.showAxes,
		protractor: isProtractor(protractor) ? protractor : null,
	};
}

function isProtractor(value: unknown): value is CanvasProtractor {
	if (!value || typeof value !== "object") return false;
	const raw = value as Record<string, unknown>;
	return (
		typeof raw.x === "number" &&
		typeof raw.y === "number" &&
		typeof raw.rotation === "number"
	);
}

export const MIN_GRID_SIZE = 4;
export const MAX_GRID_SIZE = 400;

export function clampGridSize(value: unknown): number {
	if (typeof value !== "number" || !Number.isFinite(value)) {
		return DEFAULT_PAGE_HELPERS.gridSize;
	}
	return Math.min(MAX_GRID_SIZE, Math.max(MIN_GRID_SIZE, Math.round(value)));
}

/** Presets where snapping is a sensible default. */
export function defaultSnapForPreset(preset: CanvasGridPreset): boolean {
	return preset === "grid" || preset === "coordinate";
}

/**
 * Apply a partial helper patch to a page. Writes the page meta and mirrors the
 * grid behavior onto the native editor state (`isGridMode` drives grid snapping,
 * `gridSize` is a document setting).
 */
export function setPageHelpers(
	editor: Editor,
	patch: Partial<PageHelperSettings>,
	pageId: TLPageId = editor.getCurrentPageId(),
) {
	const page = editor.getPage(pageId);
	if (!page) return;

	const current = getPageHelpers(page);
	const nextPreset = patch.gridPreset ?? current.gridPreset;
	const nextSnap =
		typeof patch.snapToGrid === "boolean"
			? patch.snapToGrid
			: patch.gridPreset !== undefined
				? defaultSnapForPreset(nextPreset)
				: current.snapToGrid;

	const next: PageHelperSettings = {
		...current,
		...patch,
		gridPreset: nextPreset,
		gridSize: clampGridSize(patch.gridSize ?? current.gridSize),
		snapToGrid: nextSnap,
		protractor:
			patch.protractor !== undefined ? patch.protractor : current.protractor,
	};

	editor.updatePage({
		id: page.id,
		meta: {
			...page.meta,
			canvasHelpers: { ...next } as any,
		},
	});

	syncNativeGridState(editor, next);
}

/** Push helper-derived settings to the native editor state without touching page meta. */
export function syncNativeGridState(editor: Editor, helpers: PageHelperSettings) {
	const { isGridMode } = editor.getInstanceState();
	if (isGridMode !== helpers.snapToGrid) {
		editor.updateInstanceState({ isGridMode: helpers.snapToGrid });
	}
	if (editor.getDocumentSettings().gridSize !== helpers.gridSize) {
		editor.updateDocumentSettings({ gridSize: helpers.gridSize });
	}
}

/**
 * Seed a page with helper settings if it does not have any yet. Used when
 * creating slides so every page starts from the same known state.
 */
export function ensurePageHelpers(editor: Editor, pageId: TLPageId, seed?: Partial<PageHelperSettings>) {
	const page = editor.getPage(pageId);
	if (!page || page.meta?.canvasHelpers) return;
	editor.updatePage({
		id: pageId,
		meta: {
			...page.meta,
			canvasHelpers: { ...DEFAULT_PAGE_HELPERS, ...seed } as any,
		},
	});
}

/** Restore the current page's helper settings onto the native editor state. */
export function restoreCurrentPageHelpers(editor: Editor) {
	syncNativeGridState(editor, getPageHelpers(editor.getCurrentPage()));
}
