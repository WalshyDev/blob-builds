import Input from '~/components/html/Input';

export interface ReleaseChannelValues {
	name: string;
	supportedVersions: string;
	dependencies: string;
	fileNaming: string;
}

export const emptyReleaseChannel: ReleaseChannelValues = {
	name: '',
	supportedVersions: '',
	dependencies: '',
	fileNaming: '$project.jar',
};

export function toReleaseChannelValues(channel: ReleaseChannelDetails): ReleaseChannelValues {
	return {
		name: channel.name,
		supportedVersions: channel.supportedVersions,
		dependencies: channel.dependencies.join(', '),
		fileNaming: channel.fileNaming,
	};
}

export function toReleaseChannelBody(values: ReleaseChannelValues) {
	return {
		name: values.name.trim(),
		supportedVersions: values.supportedVersions.trim(),
		dependencies: values.dependencies.split(',').map((dependency) => dependency.trim()).filter(Boolean),
		fileNaming: values.fileNaming.trim(),
	};
}

interface Props {
	idPrefix: string;
	values: ReleaseChannelValues;
	onChange: (values: ReleaseChannelValues) => void;
	disabled?: boolean;
}

export default function ReleaseChannelFields({ idPrefix, values, onChange, disabled }: Props) {
	function update(field: keyof ReleaseChannelValues) {
		return (event: React.ChangeEvent<HTMLInputElement>) => onChange({ ...values, [field]: event.target.value });
	}

	return <div className='grid gap-4 sm:grid-cols-2'>
		<Input
			name={`${idPrefix}-name`}
			label='Name'
			hint='Shown on your project page and used in download links.'
			placeholder='Dev'
			required
			minLength={3}
			maxLength={64}
			pattern='[a-zA-Z0-9_\-]+'
			value={values.name}
			onChange={update('name')}
			disabled={disabled}
		/>
		<Input
			name={`${idPrefix}-supportedVersions`}
			label='Supported versions'
			placeholder='1.16 - 1.21'
			required
			maxLength={20}
			value={values.supportedVersions}
			onChange={update('supportedVersions')}
			disabled={disabled}
		/>
		<Input
			name={`${idPrefix}-dependencies`}
			label='Dependencies'
			hint='Other projects this needs to run, separated by commas.'
			value={values.dependencies}
			onChange={update('dependencies')}
			disabled={disabled}
		/>
		<Input
			name={`${idPrefix}-fileNaming`}
			label='Download file name'
			hint={<>
				Use <code className='text-fg'>$project</code>, <code className='text-fg'>$releaseChannel</code>
				{' '}and <code className='text-fg'>$buildId</code>.
			</>}
			required
			minLength={3}
			maxLength={64}
			value={values.fileNaming}
			onChange={update('fileNaming')}
			disabled={disabled}
		/>
	</div>;
}
