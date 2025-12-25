/**
 * Utility functions for timing and delays
 */

/**
 * Simple promise-based delay
 */
export const sleep = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Random delay between min and max milliseconds
 */
export const randomDelay = (min: number, max: number): Promise<void> => {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min;
    return sleep(delay);
};

/**
 * Scene transition timing constants (optimized for 15-second total runtime)
 */
export const TIMINGS = {
    VERY_SHORT: 100,
    SHORT: 200,
    MEDIUM: 300,
    LONG: 400,
    VERY_LONG: 600,
    DRAMATIC: 800,
} as const;
