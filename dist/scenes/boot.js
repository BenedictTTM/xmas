/**
 * Scene 1: Boot Sequence
 * AI system initialization with technical aesthetic
 */
import ora from 'ora';
import { sleep, TIMINGS } from '../utils/delays.js';
import { SYSTEM_COLORS } from '../utils/colors.js';
import { printInstant } from '../utils/typing.js';
export const bootSequence = async () => {
    console.log();
    console.log();
    // Simplified header
    printInstant(SYSTEM_COLORS.bright('  █████╗ ██╗'));
    printInstant(SYSTEM_COLORS.bright(' ██╔══██╗██║'));
    printInstant(SYSTEM_COLORS.bright(' ███████║██║'));
    printInstant(SYSTEM_COLORS.bright(' ██╔══██║██║'));
    printInstant(SYSTEM_COLORS.bright(' ██║  ██║██║'));
    printInstant(SYSTEM_COLORS.bright(' ╚═╝  ╚═╝╚═╝'));
    console.log();
    printInstant(SYSTEM_COLORS.primary('  AI System v12.25'));
    console.log();
    await sleep(TIMINGS.SHORT);
    // System initialization
    const bootSpinner = ora({
        text: SYSTEM_COLORS.secondary('Initializing...'),
        spinner: 'dots',
    }).start();
    await sleep(300);
    bootSpinner.succeed(SYSTEM_COLORS.success('System online'));
    // Module loading - reduced to 2 modules
    const modules = [
        'Emotional intelligence',
        'Human interaction',
    ];
    for (const module of modules) {
        const spinner = ora({
            text: SYSTEM_COLORS.secondary(`Loading ${module}...`),
            spinner: 'line',
        }).start();
        await sleep(Math.random() * 150 + 150);
        spinner.succeed(SYSTEM_COLORS.dim(`${module} ready`));
    }
    console.log();
    await sleep(TIMINGS.VERY_SHORT);
    // Simplified diagnostics
    printInstant(SYSTEM_COLORS.success('  ✓ All systems operational'));
    console.log();
    await sleep(TIMINGS.SHORT);
};
//# sourceMappingURL=boot.js.map