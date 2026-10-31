import { Extension } from '@tiptap/core';
import { EditorView } from '@tiptap/pm/view';
export declare function isStraightQuote(text: string): text is "\"" | "'";
/**
 * Whether the text is set in a monospace font, like a text shape with the mono font. The TipTap
 * editor has no link back to the shape's props, so this goes by the generic `monospace` family
 * that tldraw's mono font, and any sensible replacement for it, falls back to.
 */
export declare function isMonospace(view: EditorView): boolean;
/**
 * Types characters as themselves where Typography's rewrites would be wrong:
 *
 * - Between an opening backtick and the closing one that makes the text code. TipTap already skips
 *   input rules inside code, but until the closing backtick is typed the text isn't code yet:
 *   `` `say "hi"` `` would otherwise become code holding curly quotes, and `...` in `` `...args` ``
 *   an ellipsis.
 * - Quotes in monospace text, where curly quotes look out of place. The other rewrites stay on.
 */
export declare const LiteralTypingExtension: Extension<any, any>;
