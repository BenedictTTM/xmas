/**
 * Scene 5: Personal Message
 * Slow, deliberate, poetic Christmas message
 */
import { sleep, TIMINGS } from '../utils/delays.js';
import { FESTIVE_COLORS, DECORATIONS, GRADIENTS } from '../utils/colors.js';
import { typeSlow, typeText } from '../utils/typing.js';
import chalk from 'chalk';

export const personalMessage = async (): Promise<void> => {
    // Dr. Ben's Christmas message
    const messages = [
        {
            text: FESTIVE_COLORS.brightGold('Merry Christmas, everyone!'),
            pause: TIMINGS.LONG,
        },
        {
            text: '',
            pause: TIMINGS.SHORT,
        },
        {
            text: `From ${FESTIVE_COLORS.brightRed('Dr. Ben')}, I wish you a joyful and peaceful festive season,`,
            pause: TIMINGS.MEDIUM,
        },
        {
            text: FESTIVE_COLORS.brightGreen('and a glorious, prosperous New Year ahead.'),
            pause: TIMINGS.LONG,
        },
        {
            text: '',
            pause: TIMINGS.MEDIUM,
        },
        {
            text: 'May this season bring you rest, clarity,',
            pause: TIMINGS.SHORT,
        },
        {
            text: 'and renewed strength for all that lies ahead.',
            pause: TIMINGS.MEDIUM,
        },
        {
            text: '',
            pause: TIMINGS.SHORT,
        },
        {
            text: FESTIVE_COLORS.gold('Stay safe, stay hopeful, and remember—'),
            pause: TIMINGS.MEDIUM,
        },
        {
            text: FESTIVE_COLORS.white('your current moment does not define who you are.'),
            pause: TIMINGS.LONG,
        },
        {
            text: '',
            pause: TIMINGS.SHORT,
        },
        {
            text: FESTIVE_COLORS.brightGreen('Greater days are coming.'),
            pause: TIMINGS.LONG,
        },
    ];

    for (const { text, pause } of messages) {
        if (text === '') {
            console.log();
            await sleep(pause);
        } else {
            await typeText(text, 30, 15); // Faster typing for 15-second runtime
            console.log();
            await sleep(pause);
        }
    }

    // Final flourish
    await sleep(TIMINGS.MEDIUM);
    console.log();
    console.log();

    const signature = `— ${FESTIVE_COLORS.brightRed('Dr. Ben')} ${DECORATIONS.sparkles}`;
    await typeText(signature, 40, 20);
    console.log();
    console.log();

    await sleep(TIMINGS.MEDIUM);

    // Gentle fadeout
    const farewell = `${DECORATIONS.tree} Merry Christmas ${DECORATIONS.tree}`;
    console.log();
    console.log(GRADIENTS.christmas(farewell));
    console.log();
    console.log();
};
