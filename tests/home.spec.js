import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
	test(`home page has no axe violations in ${colorScheme} theme`, async ({ page }) => {
		await page.emulateMedia({ colorScheme });
		await page.goto('/');

		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(page.locator('#work li').first()).toBeVisible();

		const results = await new AxeBuilder({ page }).analyze();
		expect(results.violations).toEqual([]);
	});

	// The theme hue is random per visit, so check contrast across the whole hue wheel.
	test(`colors meet contrast at every hue in ${colorScheme} theme`, async ({ page }) => {
		await page.emulateMedia({ colorScheme });
		await page.goto('/');

		for (let hue = 0; hue < 360; hue += 15) {
			await page.evaluate(
				([property, value]) => document.documentElement.style.setProperty(property, value),
				[colorScheme === 'dark' ? '--hue-on-dark' : '--hue-on-light', String(hue)]
			);

			const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
			const failures = results.violations.flatMap((violation) =>
				violation.nodes.map((node) => node.failureSummary)
			);
			expect(failures, `hue ${hue}`).toEqual([]);
		}
	});
}

test('skip link moves to main content', async ({ page }) => {
	await page.goto('/');
	await page.keyboard.press('Tab');

	const skipLink = page.getByRole('link', { name: 'Skip to content' });
	await expect(skipLink).toBeFocused();
	await expect(skipLink).toBeInViewport();
});

test('theme toggle switches theme', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');

	const toggle = page.getByRole('button', { name: 'Dark theme' });
	await expect(toggle).toHaveAttribute('aria-pressed', 'false');
	await toggle.click();
	await expect(toggle).toHaveAttribute('aria-pressed', 'true');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('unknown routes render the error page', async ({ page }) => {
	const response = await page.goto('/does-not-exist');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page doesn’t exist.');
});

test('hue control recolors the page and survives a theme switch', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');

	const hue = page.getByRole('slider', { name: 'Hue' });
	const link = page.locator('#work h3 a').first();

	await hue.fill('30');
	const before = await link.evaluate((node) => getComputedStyle(node).color);
	await hue.fill('200');
	await expect.poll(() => link.evaluate((node) => getComputedStyle(node).color)).not.toBe(before);

	await page.getByRole('button', { name: 'Dark theme' }).click();
	await expect(hue).toHaveValue('200');
	await expect(page.locator('html')).toHaveAttribute('style', /--hue-on-dark: 200/);
});

test('type scale and spacing controls apply and reset', async ({ page }) => {
	await page.goto('/');

	const heading = page.getByRole('heading', { level: 1 });
	const row = page.locator('#work li').first();
	const fontSize = () => heading.evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
	const rowHeight = () => row.evaluate((node) => node.getBoundingClientRect().height);
	const projectSize = () =>
		row.locator('h3').evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
	const initial = {
		fontSize: await fontSize(),
		projectSize: await projectSize(),
		rowHeight: await rowHeight()
	};

	await page.getByRole('slider', { name: 'Type scale' }).fill('1.3');
	await page.getByRole('slider', { name: 'Spacing' }).fill('1.5');
	expect(await fontSize()).toBeCloseTo(initial.fontSize * 1.3, 0);
	expect(await projectSize()).toBeCloseTo(initial.projectSize * 1.3, 0);
	expect(await rowHeight()).toBeGreaterThan(initial.rowHeight);

	await page.getByRole('button', { name: 'Reset' }).click();
	await expect.poll(fontSize).toBeCloseTo(initial.fontSize, 1);
	await expect.poll(rowHeight).toBeCloseTo(initial.rowHeight, 1);
});

test('contrast readout stays at AA or better at every hue', async ({ page }) => {
	for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
		await page.emulateMedia({ colorScheme });
		await page.goto('/');
		await page.evaluate(() => localStorage.clear());
		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);

		const hue = page.getByRole('slider', { name: 'Hue' });
		for (let value = 0; value < 360; value += 15) {
			await hue.fill(String(value));
			await expect(page.getByRole('table'), `${colorScheme} hue ${value}`).toContainText('AA');
			await expect(page.getByRole('table')).not.toContainText(/Below AA|–/);
		}
	}
});

test('largest type scale does not overflow a small screen', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');
	await page.getByRole('slider', { name: 'Type scale' }).fill('1.3');

	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - document.documentElement.clientWidth
	);
	expect(overflow).toBe(0);
});
