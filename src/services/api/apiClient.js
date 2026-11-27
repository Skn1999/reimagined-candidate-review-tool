/**
 * Custom error class for API requests
 */
export class ApiError extends Error {
  constructor(message, status = 500, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/**
 * Builds a full URL with query parameters
 *
 * @param {string} endpoint - The relative endpoint (e.g. '/candidates' or '/api/candidates')
 * @param {Record<string, any>} [params] - Query parameters
 * @returns {string}
 */
function buildUrl(endpoint, params) {
  const base = endpoint.startsWith("/api") ? endpoint : endpoint.startsWith("/") ? `/api${endpoint}` : `/api/${endpoint}`;

  if (!params || Object.keys(params).length === 0) {
    return base;
  }

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${base}?${queryString}` : base;
}

/**
 * Retries a function on server (5xx) or network errors with exponential backoff.
 *
 * @param {() => Promise<any>} fn - The async function to attempt
 * @param {{ maxRetries?: number, baseDelay?: number }} [opts]
 * @returns {Promise<any>}
 */
async function withRetry(fn, { maxRetries = 2, baseDelay = 300 } = {}) {
  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;

      const isRetryable =
        err instanceof ApiError && (err.status === 0 || err.status >= 500);

      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }

      // Exponential backoff: 300ms, 900ms
      const delay = baseDelay * Math.pow(3, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * Core fetch wrapper
 *
 * @param {string} endpoint
 * @param {RequestInit & { params?: Record<string, any> }} [options]
 * @returns {Promise<any>}
 */
async function request(endpoint, options = {}) {
  const { headers = {}, body, params, ...customConfig } = options;

  const url = buildUrl(endpoint, params);

  const config = {
    method: customConfig.method || "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    ...customConfig,
  };

  if (body !== undefined) {
    config.body = typeof body === "string" ? body : JSON.stringify(body);
  }

  return withRetry(async () => {
    let response;
    try {
      response = await fetch(url, config);
    } catch (err) {
      throw new ApiError(
        err instanceof Error ? err.message : "Network error: Failed to connect to server.",
        0,
        null
      );
    }

    let data = null;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      try {
        data = await response.json();
      } catch {
        data = null;
      }
    } else {
      try {
        data = await response.text();
      } catch {
        data = null;
      }
    }

    if (!response.ok) {
      const message =
        (data && typeof data === "object" && (data.message || data.error)) ||
        `Request failed with status ${response.status}`;
      throw new ApiError(message, response.status, data);
    }

    return data;
  });
}

export const apiClient = {
  get: (endpoint, options = {}) => request(endpoint, { ...options, method: "GET" }),
  post: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "POST", body }),
  put: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "PUT", body }),
  patch: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "PATCH", body }),
  delete: (endpoint, options = {}) => request(endpoint, { ...options, method: "DELETE" }),
  request,
};

export default apiClient;
