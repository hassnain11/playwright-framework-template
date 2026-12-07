import { request, APIRequestContext } from '@playwright/test';

export interface APIResponse<T = unknown> {
  status: number;
  data: T;
  headers: Record<string, string>;
  ok: boolean;
}

/**
 * Thin wrapper around Playwright's APIRequestContext for test setup,
 * teardown, and API-level assertions.
 */
export class APIHelper {
  private context: APIRequestContext | null = null;

  constructor(
    private readonly baseURL: string,
    private token?: string,
  ) {}

  private async ctx(): Promise<APIRequestContext> {
    if (!this.context) {
      this.context = await request.newContext({ baseURL: this.baseURL });
    }
    return this.context;
  }

  private buildHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...extra,
    };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    return headers;
  }

  private async toAPIResponse<T>(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<APIResponse<T>> {
    const status = response.status();
    const headers = response.headers();
    let data: unknown = null;
    const text = await response.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }
    return {
      status,
      data: data as T,
      headers,
      ok: status >= 200 && status < 300,
    };
  }

  /** Update auth token mid-test (e.g., after login). */
  setToken(token: string): void {
    this.token = token;
  }

  async get<T = unknown>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<APIResponse<T>> {
    const ctx = await this.ctx();
    const response = await ctx.get(endpoint, { headers: this.buildHeaders(), params });
    return this.toAPIResponse<T>(response);
  }

  async post<T = unknown>(endpoint: string, body: unknown): Promise<APIResponse<T>> {
    const ctx = await this.ctx();
    const response = await ctx.post(endpoint, { headers: this.buildHeaders(), data: body });
    return this.toAPIResponse<T>(response);
  }

  async put<T = unknown>(endpoint: string, body: unknown): Promise<APIResponse<T>> {
    const ctx = await this.ctx();
    const response = await ctx.put(endpoint, { headers: this.buildHeaders(), data: body });
    return this.toAPIResponse<T>(response);
  }

  async patch<T = unknown>(endpoint: string, body: unknown): Promise<APIResponse<T>> {
    const ctx = await this.ctx();
    const response = await ctx.patch(endpoint, { headers: this.buildHeaders(), data: body });
    return this.toAPIResponse<T>(response);
  }

  async delete<T = unknown>(endpoint: string): Promise<APIResponse<T>> {
    const ctx = await this.ctx();
    const response = await ctx.delete(endpoint, { headers: this.buildHeaders() });
    return this.toAPIResponse<T>(response);
  }

  /** Dispose the internal request context. Call once per test lifecycle. */
  async dispose(): Promise<void> {
    if (this.context) {
      await this.context.dispose();
      this.context = null;
    }
  }
}
