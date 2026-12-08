import {
	Box,
	DEFAULT_PAGE_HELPERS,
	DEFAULT_SLIDE,
	PageRecordType,
	TLPageId,
	clamp,
	getPageSlide,
	releasePointerCapture,
	setPointerCapture,
	useContainer,
	useEditor,
	useValue,
} from "@draw-editor/editor";
import { Dialog } from "radix-ui";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useUiEvents } from "../../context/events";
import { useReadonly } from "../../hooks/useReadonly";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import { TldrawUiButton } from "../primitives/Button/TldrawUiButton";
import { TldrawUiButtonIcon } from "../primitives/Button/TldrawUiButtonIcon";
import { onMovePage } from "../PageMenu/edit-pages-shared";

const ITEM_HEIGHT = 148;
const DRAG_THRESHOLD = 5;

function SlideThumbnail({ pageId, revision }: { pageId: TLPageId; revision: number }) {
	const editor = useEditor();
	const [svg, setSvg] = useState<string | null>(null);

	useEffect(() => {
		let cancelled = false;
		const page = editor.getPage(pageId);
		if (!page) return;
		const ids = [...editor.getPageShapeIds(pageId)];
		if (ids.length === 0) {
			setSvg(null);
			return;
		}
		const slide = getPageSlide(page);
		editor
			.getSvgString(ids, {
				bounds: new Box(slide.x, slide.y, slide.width, slide.height),
				background: false,
				darkMode: editor.getColorMode() === "dark",
			})
			.then((result) => {
				if (!cancelled) setSvg(result?.svg ?? null);
			})
			.catch(() => {
				if (!cancelled) setSvg(null);
			});
		return () => {
			cancelled = true;
		};
	}, [editor, pageId, revision]);

	return (
		<div
			className="tlui-filmstrip__thumb"
			dangerouslySetInnerHTML={{ __html: svg ?? "" }}
		/>
	);
}

/** @public @react */
export const DefaultFilmstrip = memo(function DefaultFilmstrip() {
	const editor = useEditor();
	const msg = useTranslation();
	const trackEvent = useUiEvents();
	const isReadonly = useReadonly();
	const container = useContainer();
	const [open, setOpen] = useState(false);

	const pages = useValue("filmstrip pages", () => editor.getPages(), [editor]);
	const currentPageId = useValue("filmstrip current", () => editor.getCurrentPageId(), [editor]);

	const [revision, setRevision] = useState(0);
	useEffect(() => {
		let timeout: ReturnType<typeof setTimeout> | null = null;
		const unlisten = editor.store.listen(
			() => {
				if (timeout) clearTimeout(timeout);
				timeout = setTimeout(() => setRevision((r) => r + 1), 300);
			},
			{ scope: "document" },
		);
		return () => {
			unlisten();
			if (timeout) clearTimeout(timeout);
		};
	}, [editor]);

	const listRef = useRef<HTMLDivElement>(null);
	const drag = useRef<{ id: TLPageId; startIndex: number; startY: number; target: number } | null>(
		null,
	);
	const justDragged = useRef(false);
	const [dragIndex, setDragIndex] = useState<number | null>(null);

	useEffect(() => {
		const list = listRef.current;
		if (!list) return;
		const index = pages.findIndex((p) => p.id === currentPageId);
		if (index === -1) return;
		const top = index * ITEM_HEIGHT;
		if (top < list.scrollTop) list.scrollTo({ top });
		else if (top + ITEM_HEIGHT > list.scrollTop + list.clientHeight) {
			list.scrollTo({ top: top + ITEM_HEIGHT - list.clientHeight });
		}
	}, [currentPageId, pages]);

	const goTo = useCallback(
		(id: TLPageId) => {
			if (justDragged.current) {
				justDragged.current = false;
				return;
			}
			editor.markHistoryStoppingPoint("change-slide");
			editor.setCurrentPage(id);
			trackEvent("change-page", { source: "page-menu" });
			setOpen(false);
		},
		[editor, trackEvent],
	);

	const addSlide = useCallback(() => {
		if (isReadonly) return;
		const id = PageRecordType.createId();
		editor.run(() => {
			editor.markHistoryStoppingPoint("add-slide");
			editor.createPage({
				id,
				name: `${msg("filmstrip.slide-name")} ${pages.length + 1}`,
				meta: { slide: { ...DEFAULT_SLIDE }, canvasHelpers: { ...DEFAULT_PAGE_HELPERS } } as any,
			});
			editor.setCurrentPage(id);
		});
		trackEvent("new-page", { source: "page-menu" });
	}, [editor, isReadonly, msg, pages.length, trackEvent]);

	const duplicateSlide = useCallback(
		(id: TLPageId) => {
			if (isReadonly) return;
			editor.markHistoryStoppingPoint("duplicate-slide");
			editor.duplicatePage(id);
			trackEvent("new-page", { source: "page-menu" });
		},
		[editor, isReadonly, trackEvent],
	);

	const deleteSlide = useCallback(
		(id: TLPageId) => {
			if (isReadonly || pages.length <= 1) return;
			editor.markHistoryStoppingPoint("delete-slide");
			editor.deletePage(id);
		},
		[editor, isReadonly, pages.length],
	);

	const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>, id: TLPageId, index: number) => {
		if (isReadonly) return;
		setPointerCapture(e.currentTarget, e);
		drag.current = { id, startIndex: index, startY: e.clientY, target: index };
	};

	const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
		const state = drag.current;
		if (!state) return;
		const delta = e.clientY - state.startY;
		if (Math.abs(delta) < DRAG_THRESHOLD) return;
		state.target = clamp(state.startIndex + Math.round(delta / ITEM_HEIGHT), 0, pages.length - 1);
		setDragIndex(state.target);
	};

	const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
		const state = drag.current;
		releasePointerCapture(e.currentTarget, e);
		drag.current = null;
		setDragIndex(null);
		if (!state) return;
		if (state.target !== state.startIndex) {
			onMovePage(editor, state.id, state.startIndex, state.target, trackEvent);
			justDragged.current = true;
		}
	};

	return (
		<>
			<Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
				<Dialog.Trigger asChild>
					<TldrawUiButton
						type="menu"
						tooltip={msg("filmstrip.title")}
						aria-label={msg("filmstrip.title")}
						data-testid="filmstrip.trigger"
					>
						<TldrawUiButtonIcon icon="slides" small />
						<span className="tlui-button__label">{msg("filmstrip.title")}</span>
					</TldrawUiButton>
				</Dialog.Trigger>
				<Dialog.Portal container={container}>
					<Dialog.Content
						className="tlui-slides-drawer"
						aria-label={msg("filmstrip.title")}
						aria-describedby={undefined}
						onOpenAutoFocus={(e) => e.preventDefault()}
					>
						<div className="tlui-filmstrip__header">
							<Dialog.Title className="tlui-filmstrip__title">
								{msg("filmstrip.title")}
							</Dialog.Title>
							<Dialog.Close asChild>
								<TldrawUiButton type="icon" tooltip={msg("filmstrip.close")}>
									<TldrawUiButtonIcon icon="cross-2" small />
								</TldrawUiButton>
							</Dialog.Close>
						</div>
						<div className="tlui-filmstrip__list" ref={listRef}>
				{pages.map((page, index) => {
					const isCurrent = page.id === currentPageId;
					const isDragging = dragIndex !== null && drag.current?.startIndex === index;
					return (
						<div
							key={page.id}
							className="tlui-filmstrip__item"
							data-current={isCurrent}
							data-dragging={isDragging}
						>
							<button
								type="button"
								className="tlui-filmstrip__item-button"
								onClick={() => goTo(page.id)}
								onPointerDown={(e) => onPointerDown(e, page.id, index)}
								onPointerMove={onPointerMove}
								onPointerUp={onPointerUp}
								onPointerCancel={onPointerUp}
								onDoubleClick={() => !isReadonly && duplicateSlide(page.id)}
								title={page.name}
							>
								<SlideThumbnail pageId={page.id} revision={revision} />
								<span className="tlui-filmstrip__index">{index + 1}</span>
							</button>
							{!isReadonly && (
								<div className="tlui-filmstrip__actions">
									<TldrawUiButton
										type="icon"
										tooltip={msg("filmstrip.duplicate")}
										onClick={() => duplicateSlide(page.id)}
									>
										<TldrawUiButtonIcon icon="duplicate" small />
									</TldrawUiButton>
									<TldrawUiButton
										type="icon"
										tooltip={msg("filmstrip.delete")}
										disabled={pages.length <= 1}
										onClick={() => deleteSlide(page.id)}
									>
										<TldrawUiButtonIcon icon="trash" small />
									</TldrawUiButton>
								</div>
							)}
						</div>
					);
				})}
			</div>
			{!isReadonly && (
				<TldrawUiButton
					type="menu"
					className="tlui-filmstrip__add"
					tooltip={msg("filmstrip.add")}
					onClick={addSlide}
					disabled={pages.length >= editor.options.maxPages}
				>
					<TldrawUiButtonIcon icon="plus" small />
					<span className="tlui-button__label">{msg("filmstrip.add")}</span>
				</TldrawUiButton>
			)}
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</>
	);
});
