/**
 * Structured logger utility.
 * Replaces console.log per constitution Art VI §6.4.
 * In development: logs to console with structured format.
 * In production: logs warnings/errors only (no debug/info).
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: string;
  data?: unknown;
  timestamp: string;
}

const isDev = process.env.NODE_ENV === 'development';

function formatEntry(entry: LogEntry): string {
  const parts = [`[${entry.timestamp}]`, `[${entry.level.toUpperCase()}]`];
  if (entry.context) parts.push(`[${entry.context}]`);
  parts.push(entry.message);
  return parts.join(' ');
}

function log(level: LogLevel, message: string, context?: string, data?: unknown): void {
  if (!isDev && (level === 'debug' || level === 'info')) return;

  const entry: LogEntry = {
    level,
    message,
    context,
    data,
    timestamp: new Date().toISOString(),
  };

  const formatted = formatEntry(entry);

  switch (level) {
    case 'debug':
    case 'info':
      // eslint-disable-next-line no-console
      console.info(formatted, data ?? '');
      break;
    case 'warn':
      // eslint-disable-next-line no-console
      console.warn(formatted, data ?? '');
      break;
    case 'error':
      // eslint-disable-next-line no-console
      console.error(formatted, data ?? '');
      break;
  }
}

/**
 * Structured logger — use instead of console.log throughout the codebase.
 *
 * @example
 * logger.info('Scene loaded', 'Universe');
 * logger.warn('GPU tier below threshold', 'WebGLSupport', { tier: 1 });
 * logger.error('Failed to load font', 'HeroParticles', err);
 */
export const logger = {
  debug: (message: string, context?: string, data?: unknown) =>
    log('debug', message, context, data),
  info: (message: string, context?: string, data?: unknown) => log('info', message, context, data),
  warn: (message: string, context?: string, data?: unknown) => log('warn', message, context, data),
  error: (message: string, context?: string, data?: unknown) =>
    log('error', message, context, data),
};
