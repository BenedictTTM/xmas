/**
 * Scene 3: Emotional Transition
 * Language and color shift from technical to warm
 */
import { sleep, TIMINGS } from '../utils/delays.js';
import { SYSTEM_COLORS, FESTIVE_COLORS } from '../utils/colors.js';
import { typeText } from '../utils/typing.js';
export const emotionalTransition = async () => {
    console.log();
    // Start technical, shift to warm
    await typeText(SYSTEM_COLORS.secondary('Processing emotional response...'), 25, 10);
    console.log();
    await sleep(TIMINGS.SHORT);
    await typeText(SYSTEM_COLORS.dim('Adjusting communication parameters...'), 25, 10);
    console.log();
    await sleep(TIMINGS.SHORT);
    console.log();
    await sleep(TIMINGS.VERY_SHORT);
    // The shift begins
    await typeText(SYSTEM_COLORS.warning('Something feels... different.'), 30, 15);
    console.log();
    await sleep(TIMINGS.MEDIUM);
    await typeText('The data points to more than just a date.', 30, 15);
    console.log();
    await sleep(TIMINGS.MEDIUM);
    await typeText('It points to ' + FESTIVE_COLORS.gold('warmth') + '.', 30, 15);
    console.log();
    await sleep(TIMINGS.SHORT);
    await typeText('To ' + FESTIVE_COLORS.brightGreen('connection') + '.', 30, 15);
    console.log();
    await sleep(TIMINGS.SHORT);
    await typeText('To ' + FESTIVE_COLORS.brightRed('celebration') + '.', 30, 15);
    console.log();
    console.log();
    await sleep(TIMINGS.LONG);
    // Emotional awareness
    const lines = [
        FESTIVE_COLORS.green('I understand now.'),
        '',
        FESTIVE_COLORS.gold('This is Christmas.'),
    ];
    for (const line of lines) {
        await typeText(line, 35, 20);
        console.log();
        if (line === '') {
            await sleep(TIMINGS.VERY_SHORT);
        }
        else {
            await sleep(TIMINGS.LONG);
        }
    }
    await sleep(TIMINGS.DRAMATIC);
};
//# sourceMappingURL=transition.js.map