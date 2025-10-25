/**
 * Next.js Instrumentation
 * Runs before everything else - ensures logger loads first
 */

export function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Import logger immediately (synchronous) to patch console before anything else
    require('./src/lib/backend-logger');
  }
}
