/**
 * Color palette and gradient utilities
 */
import chalk from 'chalk';
import gradient from 'gradient-string';

/**
 * System colors (cold, technical)
 */
export const SYSTEM_COLORS = {
    primary: chalk.cyan,
    secondary: chalk.blue,
    success: chalk.green,
    warning: chalk.yellow,
    error: chalk.red,
    dim: chalk.dim,
    bright: chalk.bold,
} as const;

/**
 * Festive colors (warm, celebratory)
 */
export const FESTIVE_COLORS = {
    red: chalk.red,
    green: chalk.green,
    gold: chalk.yellow,
    white: chalk.white,
    brightRed: chalk.bold.red,
    brightGreen: chalk.bold.green,
    brightGold: chalk.bold.yellow,
} as const;

/**
 * Gradient configurations
 */
export const GRADIENTS = {
    christmas: gradient(['#ff0000', '#00ff00', '#ffff00']),
    rainbow: gradient(['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3']),
    winter: gradient(['#00bfff', '#1e90ff', '#4169e1']),
    warmth: gradient(['#ff6b6b', '#ffd93d', '#6bcf7f']),
    passion: gradient(['#ee0979', '#ff6a00']),
} as const;

/**
 * Decorative elements
 */
export const DECORATIONS = {
    star: '⭐',
    tree: '🎄',
    gift: '🎁',
    snowflake: '❄️',
    bell: '🔔',
    sparkles: '✨',
    heart: '❤️',
    candy: '🍬',
} as const;
