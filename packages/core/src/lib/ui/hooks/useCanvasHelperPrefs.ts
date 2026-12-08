import {
	DEFAULT_USER_CANVAS_PREFS,
	UserCanvasPrefs,
	useEditor,
	useValue,
} from "@draw-editor/editor";
import { useCallback } from "react";

/**
 * Per-user canvas helper preferences (rulers, origin, units). Shared through
 * user preferences so every ruler/control in the app sees the same values.
 */
export function useCanvasHelperPrefs() {
	const editor = useEditor();
	const prefs = useValue(
		"canvas helper prefs",
		() =>
			({
				...DEFAULT_USER_CANVAS_PREFS,
				...(editor.user.getUserPreferences().canvasHelperPrefs ?? {}),
			}) as UserCanvasPrefs,
		[editor],
	);

	const updatePrefs = useCallback(
		(patch: Partial<UserCanvasPrefs>) => {
			const current = editor.user.getUserPreferences().canvasHelperPrefs;
			editor.user.updateUserPreferences({
				canvasHelperPrefs: {
					...DEFAULT_USER_CANVAS_PREFS,
					...(current ?? {}),
					...patch,
				},
			});
		},
		[editor],
	);

	return [prefs, updatePrefs] as const;
}
