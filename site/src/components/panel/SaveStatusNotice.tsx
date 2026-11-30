import Notice from '~/components/ui/Notice';
import type { useSaveState } from '~/components/panel/useSaveState';

interface Props {
	status: ReturnType<typeof useSaveState>['status'];
}

export default function SaveStatusNotice({ status }: Props) {
	if (status.state === 'error') {
		return <Notice tone='error'>{status.error}</Notice>;
	}

	if (status.state === 'saved') {
		return <Notice tone='success'>{status.message}</Notice>;
	}

	return null;
}
