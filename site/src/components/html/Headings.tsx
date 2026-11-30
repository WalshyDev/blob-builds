import clsx from 'clsx';
import type { HTMLAttributes, PropsWithChildren } from 'react';

type HeadingProps = PropsWithChildren & HTMLAttributes<HTMLHeadingElement>;

export function H1({ children, className, ...props }: HeadingProps) {
	return <h1 className={clsx('text-3xl font-semibold tracking-tight text-fg', className)} {...props}>{children}</h1>;
}

export function H2({ children, className, ...props }: HeadingProps) {
	return <h2 className={clsx('text-xl font-semibold text-fg', className)} {...props}>{children}</h2>;
}

export function H3({ children, className, ...props }: HeadingProps) {
	return <h3 className={clsx('text-lg font-medium text-fg', className)} {...props}>{children}</h3>;
}

export function H4({ children, className, ...props }: HeadingProps) {
	return <h4 className={clsx('text-base font-medium text-fg', className)} {...props}>{children}</h4>;
}
