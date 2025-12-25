/**
 * Typing animation utilities
 */
import { sleep, randomDelay } from './delays.js';

/**
 * Type text character by character with optional speed variation
 */
export const typeText = async (
    text: string,
    baseSpeed: number = 50,
    variability: number = 30
): Promise<void> => {
    for (const char of text) {
        process.stdout.write(char);

        // Add extra pause for punctuation
        if (['.', '!', '?', ','].includes(char)) {
            await randomDelay(baseSpeed + 100, baseSpeed + 200 + variability);
        } else if (char === ' ') {
            await randomDelay(baseSpeed - 20, baseSpeed + variability);
        } else {
            await randomDelay(baseSpeed - variability, baseSpeed + variability);
        }
    }
};

/**
 * Type multiple lines with natural pauses between them
 */
export const typeLines = async (
    lines: string[],
    baseSpeed: number = 50,
    linePause: number = 800
): Promise<void> => {
    for (let i = 0; i < lines.length; i++) {
        await typeText(lines[i], baseSpeed, 30);

        if (i < lines.length - 1) {
            console.log(); // New line
            await sleep(linePause);
        }
    }
    console.log(); // Final new line
};

/**
 * Type text instantly (for system messages)
 */
export const printInstant = (text: string): void => {
    console.log(text);
};

/**
 * Type with slow, dramatic pacing
 */
export const typeSlow = async (text: string): Promise<void> => {
    await typeText(text, 80, 40);
};

/**
 * Type with normal pacing
 */
export const typeNormal = async (text: string): Promise<void> => {
    await typeText(text, 50, 30);
};

/**
 * Type with fast pacing (still animated)
 */
export const typeFast = async (text: string): Promise<void> => {
    await typeText(text, 30, 20);
};
