import { useState } from 'react';
import { friendlyError } from '~/api/client';
import type { ApiResponse } from '~/api/api';

type SaveStatus =
	| { state: 'idle' }
	| { state: 'saving' }
	| { state: 'saved', message: string }
	| { state: 'error', error: string };

// Tracks a single save action so forms can show progress, success and API errors consistently
export function useSaveState() {
	const [status, setStatus] = useState<SaveStatus>({ state: 'idle' });

	async function run<T>(action: () => Promise<ApiResponse<T>>, successMessage: string): Promise<T | null> {
		setStatus({ state: 'saving' });

		const res = await action();
		if (!res.success) {
			setStatus({ state: 'error', error: friendlyError(res.error) });
			return null;
		}

		setStatus({ state: 'saved', message: successMessage });
		return res.data;
	}

	return {
		status,
		saving: status.state === 'saving',
		run,
		reset: () => setStatus({ state: 'idle' }),
	};
}
