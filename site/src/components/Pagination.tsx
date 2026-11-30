import ButtonLink from '~/components/html/ButtonLink';

interface Props {
	currentPage: number;
	totalPages: number;
}

export function Pagination({ currentPage, totalPages }: Props) {
	if (totalPages <= 1) return null;

	return (
		<nav aria-label='Pagination' className='mt-6 flex items-center justify-between gap-4'>
			<div className='w-28'>
				{currentPage > 1 && <ButtonLink href={`?page=${currentPage - 1}`} rel='prev'>Newer builds</ButtonLink>}
			</div>

			<p className='text-sm'>Page {currentPage} of {totalPages}</p>

			<div className='flex w-28 justify-end'>
				{currentPage < totalPages && <ButtonLink href={`?page=${currentPage + 1}`} rel='next'>Older builds</ButtonLink>}
			</div>
		</nav>
	);
}
