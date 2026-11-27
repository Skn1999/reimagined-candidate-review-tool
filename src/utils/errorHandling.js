/**
 * Error classifications
 */
export const ErrorType = {
  NETWORK: "network_error",
  SERVER: "server_error",
  CLIENT: "client_error",
  NOT_FOUND: "not_found",
  UNKNOWN: "unknown_error",
};

/**
 * Normalizes any error object into a predictable structured error.
 *
 * @param {unknown} error - The caught error
 * @param {string} defaultMessage - Fallback human-readable message
 * @returns {{ type: string, message: string, status?: number, originalError: unknown }}
 */
export function normalizeError(error, defaultMessage = "An unexpected error occurred.") {
  if (!error) {
    return {
      type: ErrorType.UNKNOWN,
      message: defaultMessage,
      originalError: null,
    };
  }

  // If already an ApiError or normalized error
  if (error.name === "ApiError" || error.status !== undefined) {
    const status = error.status;
    let type = ErrorType.UNKNOWN;

    if (status === 404) {
      type = ErrorType.NOT_FOUND;
    } else if (status >= 500) {
      type = ErrorType.SERVER;
    } else if (status >= 400) {
      type = ErrorType.CLIENT;
    }

    return {
      type,
      message: error.message || defaultMessage,
      status,
      originalError: error,
    };
  }

  if (error instanceof TypeError && error.message.includes("fetch")) {
    return {
      type: ErrorType.NETWORK,
      message: "Network connection lost. Please check your connection and retry.",
      originalError: error,
    };
  }

  if (error instanceof Error) {
    return {
      type: ErrorType.UNKNOWN,
      message: error.message || defaultMessage,
      originalError: error,
    };
  }

  return {
    type: ErrorType.UNKNOWN,
    message: typeof error === "string" ? error : defaultMessage,
    originalError: error,
  };
}

/**
 * Determines whether an error is transient and safe to retry automatically or manually.
 *
 * @param {unknown} error
 * @returns {boolean}
 */
export function isRetryableError(error) {
  const normalized = normalizeError(error);
  // Network failures and 5xx server errors are retryable (mock server fails every 5th request)
  return normalized.type === ErrorType.NETWORK || normalized.type === ErrorType.SERVER || (normalized.status !== undefined && normalized.status >= 500);
}

/**
 * Executes an async function with optional retry logic for transient errors.
 *
 * @template T
 * @param {() => Promise<T>} fn
 * @param {{ retries?: number, delay?: number, onRetry?: (attempt: number, error: unknown) => void }} [options]
 * @returns {Promise<T>}
 */
export async function withRetry(fn, options = {}) {
  const { retries = 1, delay = 200, onRetry } = options;

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries && isRetryableError(err)) {
        if (onRetry) onRetry(attempt + 1, err);
        await new Promise((resolve) => setTimeout(resolve, delay * (attempt + 1)));
      } else {
        throw err;
      }
    }
  }
  throw lastError;
}

export default {
  ErrorType,
  normalizeError,
  isRetryableError,
  withRetry,
};
