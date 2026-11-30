import { CheckIcon, ClipboardDocumentIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import Button from '~/components/html/Button';
import { fieldClasses } from '~/components/html/Input';

interface Props {
	projectName: string;
	releaseChannels: string[];
	defaultChannel: string | undefined;
}

function workflowStep(projectName: string, releaseChannel: string) {
	return `- name: Upload to Blob Builds
  uses: WalshyDev/blob-builds/gh-action@main
  with:
    project: ${projectName}
    releaseChannel: ${releaseChannel}
    apiToken: \${{ secrets.BLOB_BUILDS_API_TOKEN }}
    file: ./target/${projectName}.jar
    releaseNotes: \${{ github.event.head_commit.message }}`;
}

export default function UploadInstructions({ projectName, releaseChannels, defaultChannel }: Props) {
	const [releaseChannel, setReleaseChannel] = useState(defaultChannel ?? releaseChannels[0] ?? 'Dev');
	const [copied, setCopied] = useState(false);
	const snippet = workflowStep(projectName, releaseChannel);

	async function copy() {
		await navigator.clipboard.writeText(snippet);

		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	return <div className='space-y-4'>
		<ol className='list-decimal space-y-1 pl-5 text-sm'>
			<li>Copy your API token from <a className='text-slime hover:underline' href='/account'>your account</a>.</li>
			<li>
				Add it to your repository&apos;s Actions secrets as <code className='text-fg'>BLOB_BUILDS_API_TOKEN</code>.
			</li>
			<li>Add this step after your build step, and point <code className='text-fg'>file</code> at your jar.</li>
		</ol>

		<div className='flex flex-wrap items-center justify-between gap-3'>
			{releaseChannels.length > 1 && <label className='flex items-center gap-2 whitespace-nowrap text-sm'>
				Upload to
				<select
					value={releaseChannel}
					onChange={(event) => setReleaseChannel(event.target.value)}
					className={`${fieldClasses} w-auto py-1`}
				>
					{releaseChannels.map((channel) => <option key={channel}>{channel}</option>)}
				</select>
			</label>}

			<Button size='sm' onClick={copy} className='ml-auto'>
				{copied
					? <CheckIcon className='h-4 w-4 text-slime' aria-hidden='true' />
					: <ClipboardDocumentIcon className='h-4 w-4' aria-hidden='true' />}
				{copied ? 'Copied' : 'Copy step'}
			</Button>
		</div>

		<pre className='overflow-x-auto rounded-lg border border-line bg-ink p-4 text-sm text-fg'>
			<code>{snippet}</code>
		</pre>

		<p className='text-sm'>
			See the{' '}
			<a className='text-slime hover:underline' href='/docs/upload/github-action/'>GitHub Action docs</a>
			{' '}for every option.
		</p>
	</div>;
}
