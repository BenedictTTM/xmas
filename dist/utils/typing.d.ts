/**
 * Type text character by character with optional speed variation
 */
export declare const typeText: (text: string, baseSpeed?: number, variability?: number) => Promise<void>;
/**
 * Type multiple lines with natural pauses between them
 */
export declare const typeLines: (lines: string[], baseSpeed?: number, linePause?: number) => Promise<void>;
/**
 * Type text instantly (for system messages)
 */
export declare const printInstant: (text: string) => void;
/**
 * Type with slow, dramatic pacing
 */
export declare const typeSlow: (text: string) => Promise<void>;
/**
 * Type with normal pacing
 */
export declare const typeNormal: (text: string) => Promise<void>;
/**
 * Type with fast pacing (still animated)
 */
export declare const typeFast: (text: string) => Promise<void>;
//# sourceMappingURL=typing.d.ts.map