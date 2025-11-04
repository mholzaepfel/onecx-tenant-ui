import { OnecxTenantUiHarness } from 'cypress/support/harnesses/onecx-tenant-ui.harness'

describe('Tenant UI Tests with Session', () => {
  let tenantHarness: OnecxTenantUiHarness

  beforeEach(() => {
    cy.loginToOneCX(Cypress.env('DEFAULT_USER'), Cypress.env('DEFAULT_PASSWORD'))
    cy.visit('/')

    // Initialize harness and wait for page to be ready
    tenantHarness = new OnecxTenantUiHarness()

    // Use harness methods instead of cy.wait() - they have built-in smart waiting
    tenantHarness.shouldHaveRootComponent()
    tenantHarness.shouldHavePageHeader()
    tenantHarness.shouldHaveSearchForm()
  })

  it('should load tenant page with session', () => {
    cy.task('log', 'Test 1: Loading tenant page')

    tenantHarness.shouldHaveRootComponent()
    tenantHarness.verifyUrl()

    cy.screenshot('test1-tenant-loaded')
    cy.task('log', 'Test 1 completed!')
  })

  it('should display page header correctly', () => {
    cy.task('log', 'Test 2: Page header')

    tenantHarness.shouldHavePageHeader()
    tenantHarness.shouldHavePageTitle()
    tenantHarness.verifyPageTitle('Tenants')
    tenantHarness.verifyPageSubheader('Search and display Tenants')

    cy.task('log', 'Test 2 completed!')
  })

  it('should be able to use search functionality', () => {
    cy.task('log', 'Test 3: Search functionality')

    // Verify search form exists and is functional
    tenantHarness.shouldHaveSearchForm()
    tenantHarness.shouldHaveSearchInput()
    tenantHarness.shouldHaveSearchButtons()

    // Optional: Test actual search functionality
    // tenantHarness.typeOrgId('audi')
    // tenantHarness.clickSearchButton()
    // tenantHarness.shouldHaveTableRows(1)
    // tenantHarness.verifyTableContainsText('audi')

    cy.task('log', 'Test 3 completed!')
  })

  it('should display table with data', () => {
    cy.task('log', 'Test 4: Data table')

    // Verify table structure and data
    tenantHarness.shouldHaveDataTable()
    tenantHarness.shouldHaveTableHeaders()
    tenantHarness.shouldHaveTableBody()
    tenantHarness.shouldHaveTableRows(1)
    tenantHarness.shouldHavePagination()

    // Or use the combined verification
    // tenantHarness.verifyTableHasData()

    cy.task('log', 'Test 4 completed!')
  })

  it('should load complete page', () => {
    cy.task('log', 'Test 5: Complete page loading')

    tenantHarness.verifyPageFullyLoaded()

    cy.task('log', 'Test 5 completed!')
  })
})
