import defaultTheme from 'tailwindcss/defaultTheme';

const palette = {
	ink: '#141826',
	surface: '#1C2133',
	raised: '#252B41',
	line: '#323a56',
	lineStrong: '#4a5476',
	fg: '#E7E9F3',
	muted: '#9AA2BF',
	slime: '#6FD49B',
	slimeHover: '#8FE3B3',
	amber: '#F0B54A',
	danger: '#F07A7A',
};

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Rubik Variable"', ...defaultTheme.fontFamily.sans],
			},
			colors: {
				ink: palette.ink,
				surface: palette.surface,
				raised: palette.raised,
				line: {
					DEFAULT: palette.line,
					strong: palette.lineStrong,
				},
				fg: palette.fg,
				muted: palette.muted,
				slime: {
					DEFAULT: palette.slime,
					hover: palette.slimeHover,
				},
				amber: {
					DEFAULT: palette.amber,
				},
				danger: palette.danger,
			},
			// Legacy names, mapped to the palette
			textColor: {
				default: palette.muted,
				primary: palette.fg,
			},
			borderColor: {
				default: palette.line,
				hover: palette.lineStrong,
			},
			backgroundColor: {
				default: palette.ink,
				secondary: palette.surface,
				lighter: palette.raised,
			},
		},
	},
	plugins: [],
};
