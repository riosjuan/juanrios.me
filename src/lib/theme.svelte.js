import { applyThemeHue, randomHue } from '../utilities';

const STORAGE_KEY = 'theme-preference';
export const THEME = { DARK: 'dark', LIGHT: 'light' };

// Shared by the header toggle and the token controls. Only mutated in the browser.
export const theme = $state({
	/** @type {string | undefined} */
	mode: undefined,
	hue: 0,
	huePicked: false
});

// Adopt what darkmode.js applied before first paint, so hydration never changes the colors.
export const initTheme = () => {
	const root = document.documentElement;
	const mode = root.dataset.theme === THEME.DARK ? THEME.DARK : THEME.LIGHT;
	const hue = Number.parseInt(root.style.getPropertyValue(`--hue-on-${mode}`), 10);

	theme.mode = mode;
	theme.hue = Number.isNaN(hue) ? randomHue() : hue;
	applyThemeHue(theme.mode, theme.hue);
};

export const setHue = (hue, { picked = true } = {}) => {
	theme.hue = hue;
	theme.huePicked = picked;
	applyThemeHue(theme.mode, hue);
};

export const toggleMode = () => {
	const mode = theme.mode === THEME.LIGHT ? THEME.DARK : THEME.LIGHT;

	document.documentElement.setAttribute('data-theme', mode);
	theme.mode = mode;
	// Switching rolls a new hue, unless the visitor chose one.
	setHue(theme.huePicked ? theme.hue : randomHue(), { picked: theme.huePicked });

	try {
		localStorage.setItem(STORAGE_KEY, mode);
	} catch {
		// Storage can be blocked: the preference just won't persist across visits.
	}
};
