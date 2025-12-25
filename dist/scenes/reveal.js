/**
 * Scene 4: Grand Reveal
 * ASCII art Christmas message with gradient animations
 */
import figlet from 'figlet';
import { sleep, TIMINGS } from '../utils/delays.js';
import { GRADIENTS, DECORATIONS, FESTIVE_COLORS } from '../utils/colors.js';
import { printInstant } from '../utils/typing.js';
export const grandReveal = async () => {
    console.log();
    console.log();
    // Decorative border
    const border = '═'.repeat(60);
    printInstant(GRADIENTS.christmas(border));
    console.log();
    // ASCII art
    const merrySyncText = await new Promise((resolve, reject) => {
        figlet.text('MERRY', { font: 'Big', horizontalLayout: 'full' }, (err, data) => {
            if (err || !data)
                reject(err);
            else
                resolve(data);
        });
    });
    const christmasSyncText = await new Promise((resolve, reject) => {
        figlet.text('CHRISTMAS', { font: 'Big', horizontalLayout: 'full' }, (err, data) => {
            if (err || !data)
                reject(err);
            else
                resolve(data);
        });
    });
    // Display MERRY with gradient
    const merryLines = merrySyncText.split('\n');
    for (const line of merryLines) {
        if (line.trim()) {
            printInstant(GRADIENTS.passion(line));
        }
    }
    console.log();
    // Display CHRISTMAS with gradient
    const christmasLines = christmasSyncText.split('\n');
    for (const line of christmasLines) {
        if (line.trim()) {
            printInstant(GRADIENTS.warmth(line));
        }
    }
    console.log();
    printInstant(GRADIENTS.christmas(border));
    console.log();
    await sleep(TIMINGS.LONG);
    // Festive decorations
    const decoration = `  ${DECORATIONS.tree} ${DECORATIONS.star} ${DECORATIONS.gift} ${DECORATIONS.snowflake} ${DECORATIONS.bell} ${DECORATIONS.sparkles} ${DECORATIONS.candy} ${DECORATIONS.heart}  `;
    printInstant(FESTIVE_COLORS.brightGold(decoration));
    console.log();
    console.log();
    await sleep(TIMINGS.VERY_LONG);
};
//# sourceMappingURL=reveal.js.map