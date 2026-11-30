import { getStore } from '~/utils/storage';
import { timeWindowToChInterval } from '@/time/timewindow';
import { TimeWindow } from '@/types/general';

// Analytics Engine datasets are exposed to the Analytics SQL binding under `events.analyticsEngine`
const PROD_TABLE = 'events.analyticsEngine.blob_builds_downloads';
const DEV_TABLE = 'events.analyticsEngine.blob_builds_dev_downloads';

const CACHE_KEY_HOST = 'https://analytics.local';
const CACHE_TTL_SECONDS = 300;

interface AnalyticsOptions {
	projectName: string;
	timeWindow: TimeWindow;
}

export type DownloadDataPoint = {
	ts: number;
	downloads: number;
};

export interface ProjectAnalytics {
	data: DownloadDataPoint[];
	rows: number;
}

export async function fetchProjectAnalytics(opts: AnalyticsOptions): Promise<ProjectAnalytics | null> {
	const store = getStore();
	const cache = caches.default;
	const cacheKey = new Request(`${CACHE_KEY_HOST}/project/${encodeURIComponent(opts.projectName)}/${opts.timeWindow}`);

	const cachedRes = await cache.match(cacheKey);
	if (cachedRes !== undefined) {
		return cachedRes.json<ProjectAnalytics>();
	}

	const table = store.env.ENVIRONMENT === 'production' ? PROD_TABLE : DEV_TABLE;
	const result = await query<DownloadDataPoint>(`
		SELECT
			toUnixTimestamp(toStartOfInterval(timestamp, INTERVAL '1' DAY)) AS ts,
			count() AS downloads
		FROM ${table}
		WHERE timestamp >= now() - ${timeWindowToChInterval(opts.timeWindow)}
			AND index1 = $projectName
		GROUP BY ts
		ORDER BY ts ASC
	`, { projectName: opts.projectName });

	if (result === null) return null;

	const analytics: ProjectAnalytics = { data: result.data, rows: result.rows };

	const cacheableResponse = Response.json(analytics, {
		headers: { 'Cache-Control': `public, max-age=${CACHE_TTL_SECONDS}` },
	});
	store.ctx.waitUntil(cache.put(cacheKey, cacheableResponse));

	return analytics;
}

async function query<T extends Record<string, unknown>>(
	sql: string,
	params: Record<string, AnalyticsSQLParameter>,
): Promise<AnalyticsSQLResult<T> | null> {
	const store = getStore();
	store.sentry.addBreadcrumb({
		message: 'Fetching analytics',
		category: 'query',
		data: { sql, params },
	});

	try {
		return await store.env.ANALYTICS.query<T>({ query: sql, params });
	} catch (err) {
		console.error('Failed to fetch analytics', err);
		store.sentry.addBreadcrumb({
			level: 'error',
			message: 'Failed to fetch analytics',
			data: { sql, params, error: String(err) },
		});

		return null;
	}
}
