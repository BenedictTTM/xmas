/**
 * Scene 2: Cognitive Processing
 * AI analyzing context and "thinking" about Christmas
 */
import ora from 'ora';
import { sleep, randomDelay, TIMINGS } from '../utils/delays.js';
import { SYSTEM_COLORS } from '../utils/colors.js';
import { typeText, printInstant } from '../utils/typing.js';
export const cognitiveProcessing = async () => {
    printInstant(SYSTEM_COLORS.primary('Initiating analysis sequence...'));
    console.log();
    await sleep(TIMINGS.SHORT);
    // Date analysis
    const dateSpinner = ora({
        text: SYSTEM_COLORS.secondary('Analyzing current date and time...'),
        spinner: 'dots12',
    }).start();
    await sleep(400);
    dateSpinner.succeed(SYSTEM_COLORS.dim('Date identified: December 25, 2025'));
    await sleep(TIMINGS.VERY_SHORT);
    // Pattern recognition
    const patternSpinner = ora({
        text: SYSTEM_COLORS.secondary('Scanning cultural databases...'),
        spinner: 'arc',
    }).start();
    await sleep(500);
    patternSpinner.succeed(SYSTEM_COLORS.dim('Cultural patterns detected'));
    await sleep(TIMINGS.VERY_SHORT);
    // Context processing
    printInstant(SYSTEM_COLORS.dim('Processing contextual data...'));
    await sleep(TIMINGS.SHORT);
    console.log();
    await typeText(SYSTEM_COLORS.primary('  > December 25th detected'), 30, 10);
    console.log();
    await randomDelay(100, 200);
    await typeText(SYSTEM_COLORS.primary('  > Cross-referencing with historical data'), 30, 10);
    console.log();
    await randomDelay(100, 200);
    await typeText(SYSTEM_COLORS.primary('  > Pattern match: 99.9% confidence'), 30, 10);
    console.log();
    await sleep(TIMINGS.SHORT);
    console.log();
    const thinkingSpinner = ora({
        text: SYSTEM_COLORS.warning('Analyzing significance...'),
        spinner: 'bouncingBar',
    }).start();
    await sleep(500);
    thinkingSpinner.stop();
    console.log();
    await typeText(SYSTEM_COLORS.bright('  Conclusion: This is a special day.'), 30, 15);
    console.log();
    console.log();
    await sleep(TIMINGS.MEDIUM);
    // Transition moment
    printInstant(SYSTEM_COLORS.dim('Engaging emotional processing protocols...'));
    await sleep(TIMINGS.LONG);
};
//# sourceMappingURL=cognitive.js.map