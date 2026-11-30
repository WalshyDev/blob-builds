import { buttonClasses, type ButtonSize, type ButtonStyle } from '~/components/html/Button';
import type { AnchorHTMLAttributes } from 'react';

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'style'> {
	href: string;
	style?: ButtonStyle;
	size?: ButtonSize;
}

export default function ButtonLink({ href, children, className, style, size, ...props }: Props) {
	return (
		<a href={href} className={buttonClasses(style, size, className)} {...props}>
			{children}
		</a>
	);
}
