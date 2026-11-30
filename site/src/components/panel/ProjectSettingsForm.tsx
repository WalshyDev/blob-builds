import { useState } from 'react';
import { apiRequest, projectPath } from '~/api/client';
import SaveStatusNotice from '~/components/panel/SaveStatusNotice';
import { useSaveState } from '~/components/panel/useSaveState';
import Toggle from '~/components/ui/Toggle';

interface Props {
	projectName: string;
	settings: ProjectSettings;
}

export default function ProjectSettingsForm({ projectName, settings }: Props) {
	const [overwritePluginYml, setOverwritePluginYml] = useState(settings.overwritePluginYml);
	const { status, saving, run } = useSaveState();

	async function toggleOverwrite(checked: boolean) {
		setOverwritePluginYml(checked);

		const updated = await run(
			() => apiRequest('PATCH', projectPath(projectName, 'settings'), { overwritePluginYml: checked }),
			'Setting saved.',
		);

		// Put the switch back if the save failed
		if (updated === null) {
			setOverwritePluginYml(!checked);
		}
	}

	return <div className='space-y-4'>
		<Toggle
			name='overwrite-plugin-yml'
			label='Set the plugin.yml version on upload'
			description={'Rewrites the version in plugin.yml or paper-plugin.yml to the release channel and build number, '
				+ 'for example "Dev - 42". Turn this off if your jar has no plugin.yml, or uploads will be rejected.'}
			checked={overwritePluginYml}
			disabled={saving}
			onChange={toggleOverwrite}
		/>
		<SaveStatusNotice status={status} />
	</div>;
}
