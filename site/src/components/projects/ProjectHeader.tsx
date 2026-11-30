import { BookOpenIcon, CodeBracketIcon } from '@heroicons/react/20/solid';
import ButtonLink from '~/components/html/ButtonLink';

interface Props {
	project: ProjectResponse;
}

export default function ProjectHeader({ project }: Props) {
	return <header>
		<a href='/' className='text-sm text-muted hover:text-fg'>All projects</a>
		<h1 className='mt-2 break-words text-3xl font-semibold tracking-tight text-fg sm:text-4xl'>{project.name}</h1>
		{project.owner && <p className='mt-1 text-muted'>by {project.owner}</p>}

		<p className='mt-4 max-w-prose whitespace-pre-line text-lg'>{project.description}</p>

		{(project.repoLink || project.wikiLink) && <div className='mt-5 flex flex-wrap gap-2'>
			{project.repoLink && <ButtonLink href={project.repoLink} target='_blank' rel='noopener noreferrer'>
				<CodeBracketIcon className='h-4 w-4' aria-hidden='true' />
				Source code
			</ButtonLink>}
			{project.wikiLink && <ButtonLink href={project.wikiLink} target='_blank' rel='noopener noreferrer'>
				<BookOpenIcon className='h-4 w-4' aria-hidden='true' />
				Wiki
			</ButtonLink>}
		</div>}
	</header>;
}
