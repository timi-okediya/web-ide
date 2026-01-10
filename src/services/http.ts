import { API_CONFIG } from "../config/api.config";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: HeadersInit;
  signal?: AbortSignal;
}

type ApiResponse<T> = {
  success: boolean;
  status: number;
  data: T;
  error: string;
  meta: [];
};

export async function http<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, headers, signal } = options;

  const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });

  const json = (await response.json()) as ApiResponse<T>;

  if (!response.ok) {
    throw new Error(json?.error ?? `HTTP ${response.status}`);
  }

  if (!json.success) {
    throw new Error(json?.error ?? "API request failed");
  }

  return json.data;
}
