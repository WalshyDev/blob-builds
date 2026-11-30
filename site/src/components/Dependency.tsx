import { DEPENDENCIES } from '~/constants/dependencies';

export default function Dependency({ name }: { name: string }) {
	const dependency = DEPENDENCIES[name.toLowerCase()];

	if (dependency === undefined) {
		return <span className='text-fg'>{name}</span>;
	}

	return <a href={dependency.link} className='inline-flex items-center gap-1.5 text-fg hover:text-slime'>
		{dependency.icon}
		{name}
	</a>;
}
