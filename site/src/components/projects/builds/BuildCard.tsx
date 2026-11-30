import { ArrowDownTrayIcon } from '@heroicons/react/20/solid';
import hljs, { type HighlightResult } from 'highlight.js';
import Markdown from 'react-markdown';
import ButtonLink from '~/components/html/ButtonLink';
import { ExternalLink } from '~/components/html/Link';
import Badge from '~/components/ui/Badge';

interface Props {
	project: ProjectResponse;
	build: BuildResponse;
	latest?: boolean;
}

export default function BuildCard({ project, build, latest }: Props) {
	return <li className='flex flex-col gap-4 px-5 py-5 sm:flex-row sm:gap-6'>
		<div className='flex items-center gap-2 sm:w-24 sm:flex-col sm:items-start sm:gap-1'>
			<a href={build.fileDownloadUrl} className='text-lg font-semibold text-fg hover:text-slime'>
				#{build.buildId}
			</a>
			{latest && <Badge tone='slime'>Latest</Badge>}
		</div>

		<div className='min-w-0 flex-1'>
			{build.commitHash && <p className='font-mono text-sm'>
				{build.commitLink
					? <ExternalLink href={build.commitLink} showIcon={false} className='text-muted hover:text-slime'>
						{build.commitHash.substring(0, 8)}
					</ExternalLink>
					: build.commitHash.substring(0, 8)}
			</p>}

			{build.releaseNotes
				? <div className='mt-1 max-w-prose break-words text-fg'>
					<ReleaseNotes releaseNotes={build.releaseNotes} />
				</div>
				: <p className='mt-1 text-sm italic'>No release notes</p>}
		</div>

		<div className='flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start'>
			<span className='text-sm'>Supports {build.supportedVersions}</span>
			<ButtonLink
				href={build.fileDownloadUrl}
				size='sm'
				aria-label={`Download ${project.name} build ${build.buildId}`}
			>
				<ArrowDownTrayIcon className='h-4 w-4' aria-hidden='true' />
				Download
			</ButtonLink>
		</div>
	</li>;
}

function ReleaseNotes({ releaseNotes }: { releaseNotes: string }) {
	return <Markdown
		allowedElements={[
			'ul',
			'ol',
			'li',
			'a',
			'h1',
			'h2',
			'h3',
			'h4',
			'p',
			'span',
			'div',
			'pre',
			'code',
			'b',
			'strong',
			'br',
		]}
		skipHtml={true}
		components={{
			// Style lists
			ul({ children }) {
				return <ul className='my-2 list-disc space-y-1 pl-5'>{children}</ul>;
			},
			ol({ children }) {
				return <ol className='my-2 list-decimal space-y-1 pl-5'>{children}</ol>;
			},
			p({ children }) {
				return <p className='my-1'>{children}</p>;
			},
			// Make all links marked as external
			a({ href, children }) {
				return <ExternalLink href={href ?? '#'}>{children}</ExternalLink>;
			},
			// We won't render headers, instead just make them bold
			h1({ children }) {
				return <div className='pt-2 text-lg font-semibold'>{children}</div>;
			},
			h2({ children }) {
				return <div className='pt-2 font-semibold'>{children}</div>;
			},
			h3({ children }) {
				return <div className='pt-2 font-semibold'>{children}</div>;
			},
			h4({ children }) {
				return <div className='pt-2 text-sm font-semibold'>{children}</div>;
			},
			b({ children }) {
				return <span className='font-bold'>{children}</span>;
			},
			strong({ children }) {
				return <span className='font-bold'>{children}</span>;
			},
			pre({ children }) {
				return <pre className='my-2 overflow-x-auto rounded-lg bg-ink p-3 text-sm'>{children}</pre>;
			},
			code({ className, children }) {
				if (typeof children !== 'string') {
					return null;
				}

				const lang = /language-(\w+)/.exec(className || '');
				if (lang === null && !children.includes('\n')) {
					return <code className='rounded bg-raised px-1.5 py-0.5 font-mono text-sm'>{children}</code>;
				}

				return <Highlight lang={lang?.[1]} code={children} />;
			},
			// We disallow html but for extra measure kill script
			script() {
				return null;
			},
		}}
	>
		{releaseNotes}
	</Markdown>;
}

interface HighlightProps {
	lang?: string | undefined;
	code: string;
}

function Highlight({ lang, code }: HighlightProps) {
	// Unknown languages would throw, so fall back to auto detection
	const result: HighlightResult = lang !== undefined && hljs.getLanguage(lang) !== undefined
		? hljs.highlight(code, { language: lang })
		: hljs.highlightAuto(code);

	return <code className='hljs !bg-transparent !p-0' dangerouslySetInnerHTML={{ __html: result.value }} />;
}
