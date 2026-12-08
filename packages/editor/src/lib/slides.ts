import type { TLPage, TLPageId } from "@draw-editor/tlschema";
import type { Editor } from "./editor/Editor";

/** Slide dimensions are stored in page meta so each page is a 16:9 sheet. */
export interface PageSlide {
	x: number;
	y: number;
	width: number;
	height: number;
}

export const DEFAULT_SLIDE: PageSlide = { x: 0, y: 0, width: 1920, height: 1080 };

export const SLIDE_PRESETS = {
	'16:9': { width: 1920, height: 1080 },
	'4:3': { width: 1440, height: 1080 },
	'1:1': { width: 1080, height: 1080 },
} as const;

export type SlidePreset = keyof typeof SLIDE_PRESETS;

function isFiniteNumber(value: unknown): value is number {
	return typeof value === 'number' && Number.isFinite(value);
}

/** Read a page's slide geometry, falling back to the default 16:9 sheet. */
export function getPageSlide(page: TLPage | undefined): PageSlide {
	const raw = page?.meta?.slide;
	if (!raw || typeof raw !== 'object') return DEFAULT_SLIDE;
	const value = raw as Record<string, unknown>;
	if (
		!isFiniteNumber(value.x) ||
		!isFiniteNumber(value.y) ||
		!isFiniteNumber(value.width) ||
		!isFiniteNumber(value.height)
	) {
		return DEFAULT_SLIDE;
	}
	return { x: value.x, y: value.y, width: value.width, height: value.height };
}

/** Write slide geometry for a page. */
export function setPageSlide(
	editor: Editor,
	patch: Partial<PageSlide>,
	pageId: TLPageId = editor.getCurrentPageId(),
) {
	const page = editor.getPage(pageId);
	if (!page) return;
	const current = getPageSlide(page);
	const next = { ...current, ...patch };
	editor.updatePage({
		id: page.id,
		meta: {
			...page.meta,
			slide: { ...next } as any,
		},
	});
}

/** Seed a page with the default slide geometry if it has none. */
export function ensurePageSlide(editor: Editor, pageId: TLPageId = editor.getCurrentPageId()) {
	const page = editor.getPage(pageId);
	if (!page || page.meta?.slide) return;
	setPageSlide(editor, DEFAULT_SLIDE, pageId);
}

/** Apply a named aspect preset while keeping the slide's top-left corner. */
export function applySlidePreset(editor: Editor, preset: SlidePreset, pageId?: TLPageId) {
	const size = SLIDE_PRESETS[preset];
	setPageSlide(editor, { width: size.width, height: size.height }, pageId);
}

/** Center and fit the camera to a page's slide. */
export function fitSlide(editor: Editor, pageId: TLPageId = editor.getCurrentPageId()) {
	const page = editor.getPage(pageId);
	if (!page) return;
	const slide = getPageSlide(page);
	editor.zoomToBounds(
		{ x: slide.x, y: slide.y, w: slide.width, h: slide.height },
		{ inset: 64 },
	);
}

/** Constrain the camera to a page's slide bounds. */
export function constrainCameraToSlide(
	editor: Editor,
	pageId: TLPageId = editor.getCurrentPageId(),
) {
	const page = editor.getPage(pageId);
	if (!page) return;
	const slide = getPageSlide(page);
	editor.setCameraOptions({
		constraints: {
			bounds: { x: slide.x, y: slide.y, w: slide.width, h: slide.height },
			padding: { x: 48, y: 48 },
			origin: { x: 0.5, y: 0.5 },
			initialZoom: 'fit-x-100',
			baseZoom: 'fit-x-100',
			behavior: 'contain',
		},
	});
}


