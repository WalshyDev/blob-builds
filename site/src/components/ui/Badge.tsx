import clsx from 'clsx';
import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
	tone?: 'channel' | 'neutral' | 'slime';
	className?: string;
}

const tones = {
	channel: 'bg-amber/10 text-amber ring-amber/30',
	neutral: 'bg-raised text-muted ring-line',
	slime: 'bg-slime/10 text-slime ring-slime/30',
};

export default function Badge({ tone = 'neutral', className, children }: Props) {
	return <span className={clsx(
		'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
		tones[tone],
		className,
	)}>
		{children}
	</span>;
}
