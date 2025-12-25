#!/usr/bin/env node
/**
 * AI Terminal Christmas Experience
 * A cinematic journey from cold system to warm celebration
 */
import clear from 'clear';
import { bootSequence } from './scenes/boot.js';
import { cognitiveProcessing } from './scenes/cognitive.js';
import { emotionalTransition } from './scenes/transition.js';
import { grandReveal } from './scenes/reveal.js';
import { personalMessage } from './scenes/message.js';
import { sleep, TIMINGS } from './utils/delays.js';
/**
 * Main orchestrator
 */
async function main() {
    try {
        // Clear screen for clean start
        clear();
        // Scene 1: Boot Sequence
        await bootSequence();
        await sleep(TIMINGS.SHORT);
        clear();
        // Scene 2: Cognitive Processing
        await cognitiveProcessing();
        await sleep(TIMINGS.SHORT);
        clear();
        // Scene 3: Emotional Transition
        await emotionalTransition();
        await sleep(TIMINGS.SHORT);
        clear();
        // Scene 4: Grand Reveal
        await grandReveal();
        // Scene 5: Personal Message (no clear before this)
        await personalMessage();
        // Exit gracefully
        process.exit(0);
    }
    catch (error) {
        console.error('An error occurred:', error);
        process.exit(1);
    }
}
// Run the experience
main();
//# sourceMappingURL=index.js.map