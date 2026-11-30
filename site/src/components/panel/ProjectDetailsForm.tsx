import { useState } from 'react';
import { apiRequest, projectPath } from '~/api/client';
import Button from '~/components/html/Button';
import Input, { TextArea } from '~/components/html/Input';
import SaveStatusNotice from '~/components/panel/SaveStatusNotice';
import { useSaveState } from '~/components/panel/useSaveState';

interface Props {
	project: ProjectResponse;
}

export default function ProjectDetailsForm({ project }: Props) {
	const [name, setName] = useState(project.name);
	const [description, setDescription] = useState(project.description);
	const [repoLink, setRepoLink] = useState(project.repoLink ?? '');
	const [wikiLink, setWikiLink] = useState(project.wikiLink ?? '');
	const { status, saving, run } = useSaveState();

	async function save(event: React.FormEvent) {
		event.preventDefault();

		const updated = await run(() => apiRequest('PATCH', projectPath(project.name), {
			name: name.trim(),
			description: description.trim(),
			repoLink: repoLink.trim() === '' ? null : repoLink.trim(),
			wikiLink: wikiLink.trim() === '' ? null : wikiLink.trim(),
		}), 'Project details saved.');

		// The page lives at the project's name, so follow a rename
		if (updated !== null && name.trim() !== project.name) {
			window.location.assign(`/panel/project/${encodeURIComponent(name.trim())}`);
		}
	}

	return <form onSubmit={save} className='space-y-5'>
		<Input
			name='project-name'
			label='Name'
			hint='Renaming changes your project page and download links. Old links will stop working.'
			required
			minLength={3}
			maxLength={64}
			pattern='[a-zA-Z0-9_\-]+'
			value={name}
			onChange={(event) => setName(event.target.value)}
		/>
		<TextArea
			name='project-description'
			label='Description'
			required
			minLength={6}
			maxLength={2000}
			value={description}
			onChange={(event) => setDescription(event.target.value)}
		/>
		<div className='grid gap-5 sm:grid-cols-2'>
			<Input
				name='project-repo'
				label='Source code'
				hint='A GitHub or GitLab repository. Commit links on builds point here.'
				type='url'
				placeholder='https://github.com/you/project'
				value={repoLink}
				onChange={(event) => setRepoLink(event.target.value)}
			/>
			<Input
				name='project-wiki'
				label='Wiki'
				type='url'
				placeholder='https://github.com/you/project/wiki'
				value={wikiLink}
				onChange={(event) => setWikiLink(event.target.value)}
			/>
		</div>

		<div className='flex flex-wrap items-center gap-4'>
			<Button type='submit' style='primary' disabled={saving}>
				{saving ? 'Saving…' : 'Save details'}
			</Button>
			<SaveStatusNotice status={status} />
		</div>
	</form>;
}
