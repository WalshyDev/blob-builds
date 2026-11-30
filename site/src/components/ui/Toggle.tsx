import clsx from 'clsx';

interface Props {
	name: string;
	label: string;
	description?: string;
	checked: boolean;
	disabled?: boolean;
	onChange: (checked: boolean) => void;
}

export default function Toggle({ name, label, description, checked, disabled, onChange }: Props) {
	return <div className='flex items-start justify-between gap-6'>
		<div>
			<label htmlFor={name} className='block text-sm font-medium text-fg'>{label}</label>
			{description && <p id={`${name}-description`} className='mt-1 text-sm text-muted'>{description}</p>}
		</div>

		<button
			id={name}
			type='button'
			role='switch'
			aria-checked={checked}
			aria-describedby={description ? `${name}-description` : undefined}
			disabled={disabled}
			onClick={() => onChange(!checked)}
			className={clsx(
				'relative inline-flex h-6 w-11 shrink-0 rounded-full border border-line transition-colors',
				'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slime',
				'disabled:opacity-50',
				checked ? 'bg-slime' : 'bg-raised',
			)}
		>
			<span className={clsx(
				'absolute top-0.5 h-4 w-4 rounded-full transition-transform',
				checked ? 'translate-x-6 bg-ink' : 'translate-x-1 bg-muted',
			)} />
		</button>
	</div>;
}
