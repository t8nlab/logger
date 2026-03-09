import { log } from "@titanpl/native";
import { registerExtension } from "./utils/registerExtension";

/** 
 * ANSI escape sequence to reset terminal formatting.
 */
const RESET = "\x1b[0m";

/** 
 * Default color palette for the logger.
 */
const COLORS = {
    blue: "\x1b[34m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    red: "\x1b[31m",
    gray: "\x1b[90m"
};

/** 
 * Log levels and their numeric counterparts for hierarchy checking.
 */
const LEVELS = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
};

/** 
 * The current minimum log level threshold. 
 * Defaults to info (1).
 */
let currentLogLevel = LEVELS.info;

/** 
 * Actual colors mapped to each log level. This object is mutable 
 * via the configure() method.
 */
let LEVEL_COLORS = {
    debug: COLORS.gray,
    info: COLORS.blue,
    success: COLORS.green,
    warn: COLORS.yellow,
    error: COLORS.red
};

/**
 * Formats multiple arguments into a single string for logging.
 * Handles objects by stringifying them via JSON.
 * 
 * @param {any[]} args Arguments to be formatted.
 * @returns {string} The joined and formatted string.
 */
function formatArgs(args) {
    return args.map(arg => {
        if (typeof arg === "object" && arg !== null) {
            try {
                return JSON.stringify(arg);
            } catch (e) {
                return "[Circular]";
            }
        }
        return String(arg);
    }).join(" ");
}

/**
 * Common internal output function that colors the entire message.
 * 
 * @param {string} color The ANSI color string to apply.
 * @param {any[]} args The arguments to log.
 */
function output(color, args) {
    const message = formatArgs(args);
    log(`${color}${message}${RESET}`);
}

/**
 * @t8n/logger
 * 
 * A structured logging utility for TitanPL that delegates to the native log API
 * while providing a developer-friendly, colored interface.
 */
export const logger = {
    /**
     * Configures the logger settings.
     * @param {Object} options Configuration options.
     * @param {string} [options.level] The log level: "debug", "info", "warn", or "error".
     * @param {Object} [options.colors] A dictionary mapping level names to ANSI code strings.
     */
    configure(options) {
        if (!options || typeof options !== 'object') return;

        // Set level if provided
        if (options.level && typeof options.level === 'string') {
            const level = options.level.toLowerCase();
            if (LEVELS[level] !== undefined) {
                currentLogLevel = LEVELS[level];
            }
        }

        // Set colors if provided
        if (options.colors && typeof options.colors === 'object') {
            for (const [level, color] of Object.entries(options.colors)) {
                const lowLevel = level.toLowerCase();
                if (LEVEL_COLORS[lowLevel] !== undefined) {
                    LEVEL_COLORS[lowLevel] = color;
                }
            }
        }
    },

    /**
     * Logs a debug message.
     * Only visible if level is "debug".
     */
    debug(...args) {
        if (currentLogLevel <= LEVELS.debug) {
            output(LEVEL_COLORS.debug, args);
        }
    },

    /**
     * Logs an info message.
     */
    info(...args) {
        if (currentLogLevel <= LEVELS.info) {
            output(LEVEL_COLORS.info, args);
        }
    },

    /**
     * Logs a success message.
     * Visible if the current level is "info" or lower.
     */
    success(...args) {
        if (currentLogLevel <= LEVELS.info) {
            output(LEVEL_COLORS.success, args);
        }
    },

    /**
     * Logs a warning message.
     */
    warn(...args) {
        if (currentLogLevel <= LEVELS.warn) {
            output(LEVEL_COLORS.warn, args);
        }
    },

    /**
     * Logs an error message. 
     */
    error(...args) {
        if (currentLogLevel <= LEVELS.error) {
            output(LEVEL_COLORS.error, args);
        }
    }
};


registerExtension("logger", logger);