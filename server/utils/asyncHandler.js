/**
 * Wraps async route handlers/controllers so rejected promises
 * are automatically passed to the centralized Express error handler.
 */
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
