/**
 * Utility functions for timing and delays
 */
/**
 * Simple promise-based delay
 */
export declare const sleep: (ms: number) => Promise<void>;
/**
 * Random delay between min and max milliseconds
 */
export declare const randomDelay: (min: number, max: number) => Promise<void>;
/**
 * Scene transition timing constants (optimized for 15-second total runtime)
 */
export declare const TIMINGS: {
    readonly VERY_SHORT: 100;
    readonly SHORT: 200;
    readonly MEDIUM: 300;
    readonly LONG: 400;
    readonly VERY_LONG: 600;
    readonly DRAMATIC: 800;
};
//# sourceMappingURL=delays.d.ts.map