import { Page, Locator } from '@playwright/test'

export class TenantSearchHarness {
  readonly page: Page

  readonly tenantComponent: Locator
  readonly portalPage: Locator

  readonly pageHeader: Locator
  readonly pageHeaderWrapper: Locator
  readonly pageTitle: Locator
  readonly pageSubtitle: Locator
  readonly titleSection: Locator

  constructor(page: Page) {
    this.page = page

    this.tenantComponent = page.locator('ocx-tenant-component')
    this.portalPage = page.locator('ocx-portal-page')

    this.pageHeader = page.locator('ocx-page-header')
    this.pageHeaderWrapper = page.locator('[name="ocx-page-header-wrapper"]')
    this.pageTitle = page.locator('#page-header')
    this.pageSubtitle = page.locator('#page-subheader')
    this.titleSection = page.locator('section.header[aria-label="Page Header"]')
  }

  async isVisible(): Promise<boolean> {
    return this.tenantComponent.isVisible()
  }

  async waitForPage(): Promise<void> {
    // Reduzierter Timeout für schnelleres Feedback
    await this.tenantComponent.waitFor({ state: 'visible', timeout: 15000 })
    await this.pageHeader.waitFor({ state: 'visible', timeout: 10000 })
  }

  async getPageTitle(): Promise<string> {
    return this.pageTitle.innerText()
  }

  async getPageSubtitle(): Promise<string> {
    return this.pageSubtitle.innerText()
  }

  async isHeaderVisible(): Promise<boolean> {
    return this.pageHeader.isVisible()
  }
}
