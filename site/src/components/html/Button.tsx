import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

export type ButtonStyle = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const styles: Record<ButtonStyle, string> = {
	primary: 'bg-slime text-ink hover:bg-slime-hover font-medium',
	secondary: 'bg-raised text-fg border border-line hover:border-line-strong',
	ghost: 'text-muted hover:text-fg hover:bg-raised',
	danger: 'bg-transparent text-danger border border-danger/50 hover:bg-danger/10',
};

const sizes: Record<ButtonSize, string> = {
	sm: 'px-2.5 py-1 text-sm',
	md: 'px-3.5 py-2 text-sm',
	lg: 'px-5 py-3 text-base',
};

export function buttonClasses(style: ButtonStyle = 'secondary', size: ButtonSize = 'md', className?: string) {
	return clsx(
		'inline-flex items-center justify-center gap-2 rounded-lg transition-colors',
		'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slime',
		'disabled:opacity-50 disabled:pointer-events-none',
		styles[style],
		sizes[size],
		className,
	);
}

export interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
	style?: ButtonStyle;
	size?: ButtonSize;
}

export default function Button({ children, className, style, size, type = 'button', ...props }: Props) {
	return (
		<button type={type} className={buttonClasses(style, size, className)} {...props}>
			{children}
		</button>
	);
}
