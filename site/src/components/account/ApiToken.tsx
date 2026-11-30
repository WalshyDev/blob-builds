import { CheckIcon, ClipboardDocumentIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import { useState } from 'react';
import Button from '~/components/html/Button';
import Input from '~/components/html/Input';

interface Props {
	apiToken: string;
}

export default function ApiToken({ apiToken }: Props) {
	const [revealed, setRevealed] = useState(false);
	const [copied, setCopied] = useState(false);

	async function copy() {
		await navigator.clipboard.writeText(apiToken);

		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	return <div className='flex items-end gap-2'>
		<div className='flex-1'>
			<Input
				name='apiToken'
				label='API token'
				hint='Used by the GitHub Action and API to upload builds. Keep it secret.'
				readOnly
				value={apiToken}
				type={revealed ? 'text' : 'password'}
				className='font-mono text-sm'
				trailing={
					<button
						type='button'
						onClick={() => setRevealed(!revealed)}
						className={clsx(
							'rounded-md p-2 text-muted hover:text-fg',
							'focus-visible:outline focus-visible:outline-2 focus-visible:outline-slime',
						)}
						aria-label={revealed ? 'Hide API token' : 'Show API token'}
					>
						{revealed ? <EyeSlashIcon className='h-4 w-4' /> : <EyeIcon className='h-4 w-4' />}
					</button>
				}
			/>
		</div>

		<Button onClick={copy} className='mb-7' aria-live='polite'>
			{copied
				? <CheckIcon className='h-4 w-4 text-slime' aria-hidden='true' />
				: <ClipboardDocumentIcon className='h-4 w-4' aria-hidden='true' />}
			{copied ? 'Copied' : 'Copy'}
		</Button>
	</div>;
}
