// Matches check-my-car-api's global response envelope exactly
// (ResponseInterceptor + global exception filter, built in the backend's
// Phase 2). The axios client unwraps this — service modules never see it.
export interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  // class-validator returns an array when multiple fields fail
  // validation at once (see the global exception filter) — not just a
  // single string.
  message: string | string[];
  data: T;
  timestamp: string;
}

// Always normalized to a single string by the client's error handling,
// regardless of whether the backend sent one message or several.
export interface ApiError {
  statusCode: number;
  message: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
