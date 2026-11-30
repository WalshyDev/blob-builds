import moment from 'moment';
import { useEffect, useState } from 'react';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipProps } from 'recharts';
import { type ApiResponse, type DownloadAnalyticsDataPoint, type ProjectAnalyticsResponse } from '~/api/api';
import TimePicker from '~/components/charts/TimePicker';
import type { TimeWindow } from '@/types/general';
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';

interface Props {
	projectName: string;
	defaultTimeWindow: TimeWindow;
}

const SLIME = '#6FD49B';
const MUTED = '#9AA2BF';
const LINE = '#323a56';

export default function ProjectAnalyticsChart({ projectName, defaultTimeWindow }: Props) {
	const [data, setData] = useState<ChartData[] | null>(null);
	const [failed, setFailed] = useState(false);
	const [timeWindow, setTimeWindow] = useState(defaultTimeWindow);

	useEffect(() => {
		fetch(`/api/projects/${encodeURIComponent(projectName)}/analytics?timeWindow=${timeWindow}`)
			.then((res) => res.json() as Promise<ApiResponse<ProjectAnalyticsResponse>>)
			.then((res) => {
				setFailed(!res.success);
				setData(convertToChartData(timeWindow, res.success && res.data ? res.data.data : []));
			})
			.catch(() => setFailed(true));
	}, [timeWindow]);

	const total = data?.reduce((sum, point) => sum + point.value, 0) ?? 0;
	const totalLabel = failed ? '–' : data === null ? '…' : total.toLocaleString();

	return (
		<div>
			<div className='mb-4 flex flex-wrap items-end justify-between gap-4'>
				<p>
					<span className='text-3xl font-semibold text-fg'>{totalLabel}</span>
					<span className='ml-2 text-sm'>downloads in the last {timeWindow === '7d' ? '7' : '30'} days</span>
				</p>
				<TimePicker timeWindow={timeWindow} setTimeWindow={setTimeWindow} />
			</div>

			{failed && <p className='mb-2 text-sm text-danger'>Download stats could not be loaded. Try again in a minute.</p>}

			<div className='h-64'>
				<ResponsiveContainer width='100%' height='100%'>
					<BarChart data={data ?? []} margin={{ top: 4, right: 0, left: -16, bottom: 0 }}>
						<CartesianGrid vertical={false} stroke={LINE} />
						<XAxis
							dataKey='timestamp'
							tickFormatter={shortDate}
							stroke={MUTED}
							tickLine={false}
							axisLine={false}
							fontSize={12}
							minTickGap={16}
						/>
						<YAxis stroke={MUTED} tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
						<Tooltip
							cursor={{ fill: 'rgba(111, 212, 155, 0.08)' }}
							content={({ active, payload }: TooltipProps<ValueType, NameType>) => {
								if (!active || !payload || payload.length !== 1) return null;

								const bar = payload[0] as { payload: { timestamp: number }, value: number };
								return <div className='rounded-lg border border-line bg-raised px-3 py-2 text-sm shadow-lg'>
									<p className='text-muted'>{longDate(bar.payload.timestamp)}</p>
									<p className='font-medium text-fg'>{bar.value.toLocaleString()} downloads</p>
								</div>;
							}}
						/>
						<Bar dataKey='value' name='Downloads' fill={SLIME} radius={[4, 4, 0, 0]} maxBarSize={40} />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

type ChartData = {
	timestamp: number;
	value: number;
}

function convertToChartData(timeWindow: TimeWindow, data: DownloadAnalyticsDataPoint[]): ChartData[] {
	const mapped = data.map((point) => ({
		timestamp: point.ts * 1000,
		value: point.downloads,
	}));

	// TODO: Ideally move this server side
	// Fill in missing days
	if ((timeWindow === '7d' && data.length !== 7) || timeWindow === '30d' && data.length !== 30) {
		// Go back in time and add missing days with values of 0
		const yesterday = moment().utc().subtract(1, 'day').startOf('day').valueOf();
		for (let i = 0; i < (timeWindow === '7d' ? 7 : 30); i++) {
			// start from yesterday and go backwards
			const targetTs = yesterday - (i * 86400000);

			// Check if we have this data and if so, skip
			const currentData = mapped.find((point) => point.timestamp === targetTs);
			if (currentData) continue;

			// If we don't push 0
			mapped.push({ timestamp: targetTs, value: 0 });
		}
	}

	// Sort data by timestamp
	mapped.sort((a, b) => a.timestamp - b.timestamp);

	return mapped;
}

function shortDate(timestamp: number) {
	return moment(timestamp).format('D MMM');
}

function longDate(timestamp: number) {
	return moment(timestamp).format('dddd D MMMM');
}
