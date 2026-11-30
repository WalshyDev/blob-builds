import { useState } from 'react';
import { apiRequest, projectPath } from '~/api/client';
import Button from '~/components/html/Button';
import Input, { TextArea } from '~/components/html/Input';
import ReleaseChannelFields, {
	toReleaseChannelBody,
	type ReleaseChannelValues,
} from '~/components/panel/ReleaseChannelFields';
import SaveStatusNotice from '~/components/panel/SaveStatusNotice';
import { useSaveState } from '~/components/panel/useSaveState';
import Section from '~/components/ui/Section';

export default function NewProjectForm() {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [repoLink, setRepoLink] = useState('');
	const [wikiLink, setWikiLink] = useState('');
	const [channel, setChannel] = useState<ReleaseChannelValues>({
		name: 'Dev',
		supportedVersions: '',
		dependencies: '',
		fileNaming: '$project.jar',
	});
	const { status, saving, run } = useSaveState();

	async function create(event: React.FormEvent) {
		event.preventDefault();

		const projectName = name.trim();
		const created = await run(() => apiRequest('POST', projectPath(projectName, 'new'), {
			name: projectName,
			description: description.trim(),
			repoLink: repoLink.trim() === '' ? undefined : repoLink.trim(),
			wikiLink: wikiLink.trim() === '' ? undefined : wikiLink.trim(),
			releaseChannels: [toReleaseChannelBody(channel)],
		}), 'Project created.');

		if (created !== null) {
			window.location.assign(`/panel/project/${encodeURIComponent(projectName)}`);
		}
	}

	return <form onSubmit={create} className='space-y-6'>
		<Section title='Project'>
			<div className='space-y-5'>
				<Input
					name='name'
					label='Name'
					hint='Letters, numbers, dashes and underscores. This is used in your project and download links.'
					required
					minLength={3}
					maxLength={64}
					pattern='[a-zA-Z0-9_\-]+'
					placeholder='MyAddon'
					value={name}
					onChange={(event) => setName(event.target.value)}
				/>
				<TextArea
					name='description'
					label='Description'
					required
					minLength={6}
					maxLength={2000}
					placeholder='What does your project do?'
					value={description}
					onChange={(event) => setDescription(event.target.value)}
				/>
				<div className='grid gap-5 sm:grid-cols-2'>
					<Input
						name='repoLink'
						label='Source code'
						hint='Optional. A GitHub or GitLab repository.'
						type='url'
						placeholder='https://github.com/you/project'
						value={repoLink}
						onChange={(event) => setRepoLink(event.target.value)}
					/>
					<Input
						name='wikiLink'
						label='Wiki'
						hint='Optional.'
						type='url'
						value={wikiLink}
						onChange={(event) => setWikiLink(event.target.value)}
					/>
				</div>
			</div>
		</Section>

		<Section
			title='First release channel'
			description='Builds are uploaded to a release channel, like Dev or Stable. You can add more later.'
		>
			<ReleaseChannelFields idPrefix='channel' values={channel} onChange={setChannel} disabled={saving} />
		</Section>

		<div className='flex flex-wrap items-center gap-4'>
			<Button type='submit' style='primary' size='lg' disabled={saving}>
				{saving ? 'Creating…' : 'Create project'}
			</Button>
			<SaveStatusNotice status={status} />
		</div>
	</form>;
}
