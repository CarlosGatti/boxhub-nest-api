import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

export type PublicApiFetchResult = {
  endpoint: string;
  status: number;
  durationMs: number;
  rateLimitRemaining?: string | null;
  data: unknown;
};

@Injectable()
export class RequestPublicApiService {
  private readonly logger = new Logger(RequestPublicApiService.name);

  constructor(private readonly http: HttpService) {}

  get baseUrl(): string {
    return (
      process.env.REQUEST_PUBLIC_API_URL ||
      'https://re-quest.com/api/v1'
    ).replace(/\/$/, '');
  }

  get timeoutMs(): number {
    return Number(process.env.REQUEST_PUBLIC_API_TIMEOUT_MS || 15000);
  }

  get pageSize(): number {
    return Number(process.env.REQUEST_PUBLIC_API_PAGE_SIZE || 50);
  }

  get delayMs(): number {
    return Number(process.env.REQUEST_PUBLIC_API_DELAY_MS || 750);
  }

  get maxPages(): number {
    return Number(process.env.REQUEST_PUBLIC_API_MAX_PAGES || 200);
  }

  async getAgentTypes(): Promise<PublicApiFetchResult> {
    return this.getJson('/agent-types');
  }

  async getAgentsPage(page: number, limit = this.pageSize): Promise<PublicApiFetchResult> {
    return this.getJson(`/agents?page=${page}&limit=${limit}`);
  }

  /**
   * Read-only pagination against the public agents listing.
   * Stops on empty page, short page, pagination metadata, or max page safety limit.
   */
  async fetchAllAgents(): Promise<{
    profiles: Record<string, unknown>[];
    requests: PublicApiFetchResult[];
  }> {
    const profiles: Record<string, unknown>[] = [];
    const requests: PublicApiFetchResult[] = [];
    for (let page = 1; page <= this.maxPages; page += 1) {
      const result = await this.getAgentsPage(page, this.pageSize);
      requests.push(result);
      const batch = unwrapList(result.data);
      profiles.push(...batch);
      if (batch.length === 0 || batch.length < this.pageSize) break;
      if (isLastPage(result.data, page, this.pageSize, batch.length)) break;
      if (page < this.maxPages) await sleep(this.delayMs);
    }
    return { profiles, requests };
  }

  private async getJson(path: string, attempt = 1): Promise<PublicApiFetchResult> {
    const url = `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
    const started = Date.now();
    try {
      const response = await firstValueFrom(
        this.http.get(url, {
          timeout: this.timeoutMs,
          headers: {
            Accept: 'application/json',
            'User-Agent':
              'RE-Quest-Academy-DataAuditLab/1.0 (read-only; admin-internal)',
          },
          // Never forward browser cookies or RE-Quest credentials.
          validateStatus: () => true,
        }),
      );

      const status = response.status;
      if (status === 401 || status === 403 || status === 400 || status === 404) {
        throw new Error(`Public API ${path} returned HTTP ${status} (non-retryable)`);
      }
      if (status === 429 || status >= 500) {
        if (attempt < 3) {
          await sleep(this.delayMs * attempt);
          return this.getJson(path, attempt + 1);
        }
        throw new Error(`Public API ${path} returned HTTP ${status} after retries`);
      }
      if (status < 200 || status >= 300) {
        throw new Error(`Public API ${path} returned HTTP ${status}`);
      }

      const remaining =
        (response.headers?.['x-ratelimit-remaining'] as string | undefined) ??
        (response.headers?.['ratelimit-remaining'] as string | undefined) ??
        null;
      if (remaining != null && Number(remaining) === 0) {
        await sleep(this.delayMs * 2);
      }

      return {
        endpoint: path,
        status,
        durationMs: Date.now() - started,
        rateLimitRemaining: remaining,
        data: response.data,
      };
    } catch (error) {
      const axiosError = error as AxiosError;
      const temporary =
        axiosError.code === 'ECONNABORTED' ||
        axiosError.code === 'ETIMEDOUT' ||
        axiosError.code === 'ECONNRESET';
      if (temporary && attempt < 3) {
        await sleep(this.delayMs * attempt);
        return this.getJson(path, attempt + 1);
      }
      this.logger.warn(`Public API GET failed: ${path} (${axiosError.message})`);
      throw error;
    }
  }
}

export function unwrapList(payload: unknown): Record<string, unknown>[] {
  if (!payload || typeof payload !== 'object') return [];
  const root = payload as Record<string, unknown>;
  const data = root.data;
  if (Array.isArray(data)) return data as Record<string, unknown>[];
  if (data && typeof data === 'object') {
    const nested = (data as Record<string, unknown>).data;
    if (Array.isArray(nested)) return nested as Record<string, unknown>[];
  }
  if (Array.isArray(root.results)) return root.results as Record<string, unknown>[];
  return [];
}

export function isLastPage(
  payload: unknown,
  page: number,
  pageSize: number,
  batchLength: number,
): boolean {
  if (batchLength === 0 || batchLength < pageSize) return true;
  if (!payload || typeof payload !== 'object') return false;
  const root = payload as Record<string, unknown>;
  const metaCandidates = [root.meta, root.pagination, (root.data as any)?.meta].filter(
    Boolean,
  ) as Record<string, unknown>[];
  for (const meta of metaCandidates) {
    const totalPages = Number(meta.totalPages ?? meta.lastPage ?? meta.pages);
    if (Number.isFinite(totalPages) && page >= totalPages) return true;
    if (meta.hasNextPage === false || meta.hasMore === false) return true;
  }
  return false;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
