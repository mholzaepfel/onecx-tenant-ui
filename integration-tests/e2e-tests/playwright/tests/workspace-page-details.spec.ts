import * as fs from 'fs'
import { test, expect } from '../harnesses/ocx-base.fixture'
import { TenantSearchHarness } from '../harnesses'
import { t } from '../harnesses/i18n'

const outputDir = process.env.OUTPUT_DIR || '/e2e-results'

fs.mkdirSync(`${outputDir}/screenshots`, { recursive: true })

test.describe('Workspace Page Details', () => {
  let harness: TenantSearchHarness

  test.beforeEach(async ({ page }) => {
    harness = new TenantSearchHarness(page)
    await page.goto('')
    await page.waitForLoadState('domcontentloaded')
    if (page.url().includes('/realms/')) {
      throw new Error(`Auth failed – redirected to Keycloak: ${page.url()}`)
    }
    await harness.waitForPage()
  })

  test.describe('Search page Page', () => {
    test('page title is correct', async () => {
      const pageTitle = await harness.getPageTitle()
      await expect(pageTitle).toContain(t('page_title'))
    })

    test('page subtitle is correct', async () => {
      const pageSubtitle = await harness.getPageSubtitle()
      await expect(pageSubtitle).toContain(t('page_subtitle'))
    })
  })
})
