import { Disclosure } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Logo from '~/components/icons/Logo';

interface Item {
	name: string;
	href: string;
}

const navigation: Item[] = [
	{ name: 'Projects', href: '/' },
	{ name: 'API docs', href: '/docs' },
];

const loggedInNavigation: Item[] = [
	{ name: 'Your projects', href: '/panel' },
	{ name: 'Account', href: '/account' },
];

const loggedOutNavigation: Item[] = [
	{ name: 'Log in', href: '/login' },
];

interface Props {
	loggedIn: boolean;
	currentPath: string;
}

function isCurrent(item: Item, currentPath: string) {
	if (item.href === '/') {
		return currentPath === '/' || currentPath.startsWith('/project/');
	}

	return currentPath.startsWith(item.href);
}

export default function Navbar({ loggedIn, currentPath }: Props) {
	const accountNavigation = loggedIn ? loggedInNavigation : loggedOutNavigation;

	return (
		<Disclosure as='nav' className='border-b border-line bg-surface'>
			{({ open }) => (
				<>
					<div className='mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-6 lg:px-8'>
						<a href='/' className='flex items-center gap-2 text-fg'>
							<Logo className='h-7 w-7 text-slime' />
							<span className='text-lg font-semibold tracking-tight'>Blob Builds</span>
						</a>

						<div className='hidden flex-1 items-center justify-between sm:flex'>
							<div className='flex gap-1'>
								{navigation.map((item) => (
									<NavItem key={item.href} item={item} current={isCurrent(item, currentPath)} />
								))}
							</div>

							<div className='flex gap-1'>
								{accountNavigation.map((item) => (
									<NavItem key={item.href} item={item} current={isCurrent(item, currentPath)} />
								))}
							</div>
						</div>

						<Disclosure.Button className={clsx(
							'ml-auto rounded-lg p-2 text-muted hover:bg-raised hover:text-fg sm:hidden',
							'focus-visible:outline focus-visible:outline-2 focus-visible:outline-slime',
						)}>
							<span className='sr-only'>{open ? 'Close menu' : 'Open menu'}</span>
							{open
								? <XMarkIcon className='h-6 w-6' aria-hidden='true' />
								: <Bars3Icon className='h-6 w-6' aria-hidden='true' />}
						</Disclosure.Button>
					</div>

					<Disclosure.Panel className='border-t border-line sm:hidden'>
						<div className='space-y-1 px-4 py-3'>
							{[...navigation, ...accountNavigation].map((item) => (
								<NavItem key={item.href} item={item} current={isCurrent(item, currentPath)} block />
							))}
						</div>
					</Disclosure.Panel>
				</>
			)}
		</Disclosure>
	);
}

interface NavItemProps {
	item: Item;
	current: boolean;
	block?: boolean;
}

function NavItem({ item, current, block }: NavItemProps) {
	return <a
		href={item.href}
		className={clsx(
			'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
			'focus-visible:outline focus-visible:outline-2 focus-visible:outline-slime',
			current ? 'bg-raised text-fg' : 'text-muted hover:bg-raised hover:text-fg',
			block && 'block',
		)}
		aria-current={current ? 'page' : undefined}
	>
		{item.name}
	</a>;
}
