import clsx from 'clsx';
import type { TimeWindow } from '@/types/general';

interface Props {
	timeWindow: TimeWindow;
	setTimeWindow: (timeWindow: TimeWindow) => void;
}

const options: { value: TimeWindow, label: string }[] = [
	{ value: '7d', label: '7 days' },
	{ value: '30d', label: '30 days' },
];

export default function TimePicker({ timeWindow, setTimeWindow }: Props) {
	return (
		<div role='radiogroup' aria-label='Time range' className='inline-flex rounded-lg border border-line bg-ink p-0.5'>
			{options.map((option) => (
				<button
					key={option.value}
					type='button'
					role='radio'
					aria-checked={timeWindow === option.value}
					onClick={() => setTimeWindow(option.value)}
					className={clsx(
						'rounded-md px-3 py-1 text-sm',
						'focus-visible:outline focus-visible:outline-2 focus-visible:outline-slime',
						timeWindow === option.value ? 'bg-raised text-fg' : 'text-muted hover:text-fg',
					)}
				>
					{option.label}
				</button>
			))}
		</div>
	);
}
