import { Extension } from '@tiptap/core';
/**
 * The pairs the selection gets wrapped in, keyed by the character you type: with `hello` selected,
 * typing `(` gives `(hello)` and typing `¡` gives `¡hello!`.
 *
 * Either half of a pair wraps in the whole pair. `¡` and `¿` are out of reach on most keyboard
 * layouts, so typing the `!` or `?` that closes them has to work too.
 *
 * A straight quote wraps in the curly pair, because {@link https://tiptap.dev/docs/editor/extensions/functionality/typography | Typography}
 * turns a typed `"` into `“` or `”` anyway. Inside code or monospace text it wraps in straight
 * quotes. Pass your own `pairs` to {@link WrapSelectionExtension} to wrap in straight quotes
 * everywhere, or to add pairs of your own.
 *
 * @public
 */
export declare const defaultWrappingPairs: Record<string, readonly [string, string]>;
/**
 * Options for {@link WrapSelectionExtension}.
 *
 * @public
 */
export interface WrapSelectionOptions {
    /**
     * The `[opening, closing]` pair to wrap the selection in, keyed by the character typed.
     * Defaults to {@link defaultWrappingPairs}.
     */
    pairs: Record<string, readonly [string, string]>;
}
/**
 * Wraps the selected text in a pair of matching characters instead of replacing it: select `hello`,
 * press `¡` or `!`, and you get `¡hello!`. See {@link defaultWrappingPairs} for the pairs, which
 * can be replaced or extended through the extension's `pairs` option.
 *
 * A backtick is the exception: it toggles the `code` mark on the selection instead, when the schema
 * has one.
 *
 * @public
 */
export declare const WrapSelectionExtension: Extension<WrapSelectionOptions, any>;
