/**
 * Log levels available to the logger. 
 * 'success' is a specialized version of 'info'.
 */
export type LogLevel = "debug" | "info" | "success" | "warn" | "error";

/**
 * Configuration options for the logger.
 */
export interface LoggerConfig {
    /**
     * The minimum log level required for messages to be displayed.
     * Defaults to "info".
     */
    level?: "debug" | "info" | "warn" | "error";

    /**
     * Custom ANSI color escape sequences for each log level.
     */
    colors?: Partial<Record<LogLevel, string>>;
}

/**
 * @t8n/logger
 * 
 * A structured, lightweight developer logging utility for TitanPL.
 * Built on top of the native Titan logging API to ensure zero overhead
 * and consistent runtime behavior.
 * 
 * This logger colors the entire message based on the level color and 
 * does not print a text prefix (like "INFO").
 */
export interface Logger {
    /**
     * Configures the logger level and colors.
     * 
     * @param options Configuration object containing level and/or colors.
     * @example
     * ```js
     * logger.configure({
     *   level: "debug",
     *   colors: {
     *     info: "\x1b[36m",
     *     success: "\x1b[35m"
     *   }
     * });
     * ```
     */
    configure(options: LoggerConfig): void;

    /**
     * Logs a debug message. 
     * The entire message is colored gray by default.
     * Visible only when the log level is set to "debug".
     * 
     * @param args One or more values to log. Objects are automatically JSON stringified.
     */
    debug(...args: any[]): void;

    /**
     * Logs an informational message.
     * The entire message is colored blue by default.
     * 
     * @param args One or more values to log.
     */
    info(...args: any[]): void;

    /**
     * Logs a success message.
     * The entire message is colored green by default.
     * 
     * @param args One or more values to log.
     */
    success(...args: any[]): void;

    /**
     * Logs a warning message for non-fatal issues.
     * The entire message is colored yellow by default.
     * 
     * @param args One or more values to log.
     */
    warn(...args: any[]): void;

    /**
     * Logs an error message for critical failures.
     * The entire message is colored red by default.
     * 
     * @param args One or more values to log.
     */
    error(...args: any[]): void;
}

/**
 * The default singleton logger instance for the application.
 * This instance delegates directly to the Titan native `log()` function.
 */
export const logger: Logger;
