import { test, expect } from '@playwright/test'

test.describe('ORBIT E2E & Visual Regression', () => {
  test('Docs app renders navigation and code examples', async ({ page }) => {
    const docsUrl = process.env.DOCS_URL ?? 'http://localhost:5176'
    await page.goto(docsUrl)
    await expect(page.getByRole('heading', { name: 'Getting Started' })).toBeVisible()
    await page.getByRole('button', { name: 'Dynamic Forms' }).click()
    await expect(page.getByRole('heading', { name: 'Dynamic Forms' })).toBeVisible()
    await expect(page).toHaveScreenshot('docs-dynamic-forms.png', { maxDiffPixelRatio: 0.02 })
  })

  test('Form Builder adds a field and previews it', async ({ page }) => {
    const builderUrl = process.env.FORM_BUILDER_URL ?? 'http://localhost:5174'
    await page.goto(builderUrl)
    await expect(page.getByRole('heading', { name: 'ORBIT Form Builder' })).toBeVisible()
    await page.getByRole('button', { name: '+ Text' }).click()
    await page.getByRole('button', { name: 'JSON' }).click()
    await expect(page.locator('pre')).toContainText('text_3')
    await expect(page).toHaveScreenshot('form-builder-json.png', { maxDiffPixelRatio: 0.02 })
  })
})
