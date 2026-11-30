import clsx from 'clsx';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

export const fieldClasses = clsx(
	'w-full rounded-lg border border-line bg-ink px-3 py-2 text-fg placeholder:text-muted/70',
	'focus:border-slime focus:outline-none focus:ring-1 focus:ring-slime',
	'disabled:cursor-not-allowed disabled:text-muted',
);

interface FieldProps {
	name: string;
	label?: string | undefined;
	hint?: ReactNode | undefined;
	error?: string | undefined;
	children: ReactNode;
}

// Label, hint and error around any control
export function Field({ name, label, hint, error, children }: FieldProps) {
	return <div className='space-y-1.5'>
		{label && <label htmlFor={name} className='block text-sm font-medium text-fg'>
			{label}
		</label>}

		{children}

		{hint && !error && <p id={`${name}-hint`} className='text-sm text-muted'>{hint}</p>}
		{error && <p id={`${name}-error`} className='text-sm text-danger'>{error}</p>}
	</div>;
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	name: string;
	label?: string | undefined;
	hint?: ReactNode | undefined;
	error?: string | undefined;
	trailing?: ReactNode | undefined;
}

export default function Input({ name, label, hint, error, trailing, className, ...props }: InputProps) {
	return <Field name={name} label={label} hint={hint} error={error}>
		<div className='relative'>
			<input
				id={name}
				name={name}
				aria-invalid={error !== undefined}
				aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
				className={clsx(fieldClasses, trailing !== undefined && 'pr-12', className)}
				{...props}
			/>
			{trailing !== undefined && <div className='absolute inset-y-0 right-1 flex items-center'>{trailing}</div>}
		</div>
	</Field>;
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
	name: string;
	label?: string | undefined;
	hint?: ReactNode | undefined;
	error?: string | undefined;
}

export function TextArea({ name, label, hint, error, className, ...props }: TextAreaProps) {
	return <Field name={name} label={label} hint={hint} error={error}>
		<textarea
			id={name}
			name={name}
			aria-invalid={error !== undefined}
			className={clsx(fieldClasses, 'min-h-28', className)}
			{...props}
		/>
	</Field>;
}
