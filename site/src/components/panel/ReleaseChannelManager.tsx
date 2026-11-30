import { PlusIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import { apiRequest, projectPath } from '~/api/client';
import Button from '~/components/html/Button';
import ReleaseChannelFields, {
	emptyReleaseChannel,
	toReleaseChannelBody,
	toReleaseChannelValues,
	type ReleaseChannelValues,
} from '~/components/panel/ReleaseChannelFields';
import SaveStatusNotice from '~/components/panel/SaveStatusNotice';
import { useSaveState } from '~/components/panel/useSaveState';
import Badge from '~/components/ui/Badge';

interface Props {
	projectName: string;
	releaseChannels: ReleaseChannelDetails[];
	defaultReleaseChannel: string | null;
}

export default function ReleaseChannelManager({ projectName, releaseChannels, defaultReleaseChannel }: Props) {
	const [channels, setChannels] = useState(releaseChannels);
	const [defaultChannel, setDefaultChannel] = useState(defaultReleaseChannel);
	const [editing, setEditing] = useState<string | null>(null);
	const [adding, setAdding] = useState(channels.length === 0);
	const defaultSave = useSaveState();

	async function makeDefault(channelName: string) {
		const updated = await defaultSave.run(
			() => apiRequest('PATCH', projectPath(projectName), { defaultReleaseChannel: channelName }),
			`${channelName} is now the default channel.`,
		);

		if (updated !== null) {
			setDefaultChannel(channelName);
		}
	}

	function onChannelSaved(previousName: string, saved: ReleaseChannelDetails) {
		setChannels(channels.map((channel) => channel.name === previousName ? saved : channel));

		if (defaultChannel === previousName) {
			setDefaultChannel(saved.name);
		}

		setEditing(null);
	}

	function onChannelAdded(added: ReleaseChannelDetails) {
		setChannels([...channels, added]);

		// The API makes the first channel the default
		if (channels.length === 0) {
			setDefaultChannel(added.name);
		}

		setAdding(false);
	}

	return <div className='space-y-4'>
		<SaveStatusNotice status={defaultSave.status} />

		{channels.length > 0 && <ul className='divide-y divide-line rounded-lg border border-line'>
			{channels.map((channel) => <li key={channel.name} className='p-4'>
				{editing === channel.name
					? <EditReleaseChannel
						projectName={projectName}
						channel={channel}
						onSaved={(saved) => onChannelSaved(channel.name, saved)}
						onCancel={() => setEditing(null)}
					/>
					: <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
						<div className='min-w-0'>
							<div className='flex items-center gap-2'>
								<span className='font-medium text-fg'>{channel.name}</span>
								{channel.name === defaultChannel && <Badge tone='slime'>Default</Badge>}
							</div>
							<p className='mt-1 text-sm'>
								Supports {channel.supportedVersions}
								{channel.dependencies.length > 0 && <>, requires {channel.dependencies.join(', ')}</>}
								, downloads as <code className='text-fg'>{channel.fileNaming}</code>
							</p>
						</div>

						<div className='flex shrink-0 gap-2'>
							{channel.name !== defaultChannel && <Button
								size='sm'
								style='ghost'
								disabled={defaultSave.saving}
								onClick={() => makeDefault(channel.name)}
							>
								Make default
							</Button>}
							<Button size='sm' onClick={() => setEditing(channel.name)}>Edit</Button>
						</div>
					</div>}
			</li>)}
		</ul>}

		{adding
			? <AddReleaseChannel
				projectName={projectName}
				onAdded={onChannelAdded}
				onCancel={channels.length > 0 ? () => setAdding(false) : undefined}
			/>
			: <Button onClick={() => setAdding(true)}>
				<PlusIcon className='h-4 w-4' aria-hidden='true' />
				Add release channel
			</Button>}
	</div>;
}

interface EditProps {
	projectName: string;
	channel: ReleaseChannelDetails;
	onSaved: (channel: ReleaseChannelDetails) => void;
	onCancel: () => void;
}

function EditReleaseChannel({ projectName, channel, onSaved, onCancel }: EditProps) {
	const [values, setValues] = useState<ReleaseChannelValues>(toReleaseChannelValues(channel));
	const { status, saving, run } = useSaveState();

	async function save(event: React.FormEvent) {
		event.preventDefault();

		const path = projectPath(projectName, channel.name);
		const saved = await run(
			() => apiRequest<ReleaseChannelDetails>('PATCH', path, toReleaseChannelBody(values)),
			'Release channel saved.',
		);

		if (saved !== null) {
			onSaved(saved);
		}
	}

	return <form onSubmit={save} className='space-y-4'>
		<ReleaseChannelFields idPrefix={`edit-${channel.name}`} values={values} onChange={setValues} disabled={saving} />
		<SaveStatusNotice status={status} />
		<div className='flex gap-2'>
			<Button type='submit' style='primary' disabled={saving}>{saving ? 'Saving…' : 'Save channel'}</Button>
			<Button style='ghost' onClick={onCancel} disabled={saving}>Cancel</Button>
		</div>
	</form>;
}

interface AddProps {
	projectName: string;
	onAdded: (channel: ReleaseChannelDetails) => void;
	onCancel?: (() => void) | undefined;
}

function AddReleaseChannel({ projectName, onAdded, onCancel }: AddProps) {
	const [values, setValues] = useState<ReleaseChannelValues>(emptyReleaseChannel);
	const { status, saving, run } = useSaveState();

	async function add(event: React.FormEvent) {
		event.preventDefault();

		const path = projectPath(projectName, 'release-channels');
		const added = await run(
			() => apiRequest<ReleaseChannelDetails>('POST', path, toReleaseChannelBody(values)),
			'Release channel added.',
		);

		if (added !== null) {
			onAdded(added);
		}
	}

	return <form onSubmit={add} className='space-y-4 rounded-lg border border-dashed border-line-strong p-4'>
		<h3 className='font-medium text-fg'>New release channel</h3>
		<ReleaseChannelFields idPrefix='new-channel' values={values} onChange={setValues} disabled={saving} />
		<SaveStatusNotice status={status} />
		<div className='flex gap-2'>
			<Button type='submit' style='primary' disabled={saving}>{saving ? 'Adding…' : 'Add channel'}</Button>
			{onCancel && <Button style='ghost' onClick={onCancel} disabled={saving}>Cancel</Button>}
		</div>
	</form>;
}
