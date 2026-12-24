// Removes a specified class from all elements.
export const removeClass = (className) => {
	const elements = document.querySelectorAll(`.${className}`);

	for (const element of elements) {
		if (element.classList.contains(className)) {
			element.classList.remove(className);
		}
	}
};

// Generates a random hue value between 0 and 359.
export const randomHue = () => Math.floor(Math.random() * 360);

// Sets the theme hue based on the theme type.
export const applyThemeHue = (theme, hue) => {
	const root = document.documentElement;

	if (theme === 'dark') {
		root.style.setProperty('--hue-on-dark', hue);
		root.style.removeProperty('--hue-on-light');
	} else {
		root.style.setProperty('--hue-on-light', hue);
		root.style.removeProperty('--hue-on-dark');
	}
};

/** @type {CanvasRenderingContext2D | null | undefined} */
let colorContext;

// Resolves any CSS color to 8-bit sRGB by painting it, since tokens are defined in oklch/lch.
export const toRgb = (color) => {
	colorContext ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
	if (!colorContext) return [0, 0, 0];

	colorContext.fillStyle = color;
	colorContext.fillRect(0, 0, 1, 1);
	return [...colorContext.getImageData(0, 0, 1, 1).data.slice(0, 3)];
};

// WCAG relative luminance.
const luminance = (rgb) => {
	const [red, green, blue] = rgb.map((channel) => {
		const value = channel / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

// WCAG contrast ratio between two sRGB colors, from 1 to 21.
export const contrastRatio = (first, second) => {
	const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
	return (lighter + 0.05) / (darker + 0.05);
};
