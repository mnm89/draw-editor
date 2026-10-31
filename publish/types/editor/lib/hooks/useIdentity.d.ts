/** @internal */
export declare function useShallowArrayIdentity<T extends readonly any[] | null | undefined>(arr: T): T;
/** @internal */
export declare function useShallowObjectIdentity<T extends object | null | undefined>(obj: T): T;
/**
 * For small option objects that may nest (e.g. camera constraints), where a shallow comparison
 * would still see a fresh identity on every render. Functions and class instances inside still
 * compare by reference, so an inline callback or a fresh `Extension.configure()` counts as a change.
 *
 * @internal
 */
export declare function useDeepObjectIdentity<T extends object | null | undefined>(obj: T): T;
