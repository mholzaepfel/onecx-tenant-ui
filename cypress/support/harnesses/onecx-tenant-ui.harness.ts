export class OnecxTenantUiHarness {
  private header: string = 'Tenants'
  private subheader: string = 'Search and display Tenants'

  constructor(header?: string, subheader?: string) {
    if (header !== undefined) {
      this.header = header
    }
    if (subheader !== undefined) {
      this.subheader = subheader
    }
  }

  // Selectors matching the actual DOM
  private readonly SELECTORS = {
    // Root component
    ROOT_COMPONENT: 'ocx-tenant-component',

    // Header elements
    HEADER_SECTION: 'section.header[aria-label="Page Header"]',
    PAGE_HEADER: '#page-header',
    PAGE_SUBHEADER: '#page-subheader',

    // Search form elements
    SEARCH_CRITERIA_SECTION: 'section[aria-label="Search Criteria"]',
    SEARCH_CONTROLS_SECTION: 'section[aria-label="Search Controls"]',
    ORG_ID_INPUT: '#tm_search_orgId',
    SEARCH_BUTTON: '#searchButton',
    RESET_BUTTON: '#resetButton',

    // Data table elements
    DATA_TABLE: '#dataTable_Data',
    TABLE_ELEMENT: 'table[id*="pn_id"]',
    TABLE_HEADER: 'thead.p-datatable-thead',
    TABLE_BODY: 'tbody.p-datatable-tbody',
    TABLE_ROWS: 'tbody.p-datatable-tbody tr',

    // Pagination
    PAGINATOR: 'p-paginator'
  }

  // ===== Root Component =====

  shouldHaveRootComponent() {
    this.getRootComponent().should('exist').and('be.visible')
    return this
  }

  // ===== Header Section =====
  shouldHaveHeaderSection() {
    this.getHeaderSection().should('exist').and('be.visible')
    return this
  }

  shouldHavePageHeader() {
    this.getPageHeader().should('exist').and('be.visible')
    return this
  }

  shouldHavePageTitle() {
    return this.shouldHavePageHeader()
  }

  verifyPageTitle(expectedTitle: string) {
    this.getPageHeader().should('have.text', expectedTitle)
    return this
  }

  verifyPageSubheader(expectedText: string) {
    this.getPageSubheader().should('exist').and('be.visible').and('have.text', expectedText)
    return this
  }

  verifyHeaderBranding() {
    this.shouldHaveHeaderSection()
    this.verifyPageTitle(this.header)
    this.verifyPageSubheader(this.subheader)
    return this
  }

  // ===== Search Form =====

  shouldHaveSearchForm() {
    this.getSearchCriteriaSection().should('exist').and('be.visible')

    this.getSearchControlsSection().should('exist').and('be.visible')

    return this
  }

  shouldHaveSearchInput() {
    this.getOrgIdInput().should('exist').and('be.visible').and('not.be.disabled')
    return this
  }

  shouldHaveSearchButtons() {
    this.getSearchButton().should('exist').and('be.visible')

    this.getResetButton().should('exist').and('be.visible')

    return this
  }

  // Search interactions
  typeOrgId(orgId: string) {
    this.getOrgIdInput().clear().type(orgId).should('have.value', orgId)

    return this
  }

  clickSearchButton() {
    this.getSearchButton().click()
    return this
  }

  clickResetButton() {
    this.getResetButton().click()
    return this
  }

  performSearch(orgId: string) {
    this.typeOrgId(orgId)
    this.clickSearchButton()
    return this
  }

  // ===== Data Table =====

  shouldHaveDataTable() {
    this.getDataTable().should('exist').and('be.visible')

    this.getTableElement().should('exist').and('be.visible')

    return this
  }

  shouldHaveTableHeaders() {
    this.getTableHeader().should('exist').and('be.visible')
    return this
  }

  shouldHaveTableBody() {
    this.getTableBody().should('exist').and('be.visible')
    return this
  }

  shouldHaveTableRows(minRows: number = 1) {
    this.getTableRows().should('have.length.at.least', minRows)

    cy.task('log', `✓ Table has at least ${minRows} rows`)
    return this
  }

  verifyTableHasData() {
    this.shouldHaveDataTable()
    this.shouldHaveTableHeaders()
    this.shouldHaveTableBody()
    this.shouldHaveTableRows(1)
    return this
  }

  shouldHavePagination() {
    this.getPaginator().should('exist').and('be.visible')
    return this
  }

  // Verify specific table content
  verifyTableContainsText(text: string) {
    this.getTableBody().should('contain.text', text)
    return this
  }

  verifyTableRowCount(expectedCount: number) {
    this.getTableRows().should('have.length', expectedCount)
    return this
  }

  // ===== Combined Verifications =====

  verifyPageFullyLoaded() {
    this.shouldHaveRootComponent()
    this.shouldHavePageHeader()
    this.shouldHaveSearchForm()
    this.shouldHaveDataTable()
    return this
  }

  // Verify URL matches tenant path
  verifyUrl() {
    cy.url().should('include', Cypress.env('TENANT_PATH') || '/tenant')
    return this
  }

  private getRootComponent() {
    return cy.get(this.SELECTORS.ROOT_COMPONENT)
  }

  private getHeaderSection() {
    return cy.get(this.SELECTORS.HEADER_SECTION)
  }

  private getPageHeader() {
    return cy.get(this.SELECTORS.PAGE_HEADER)
  }

  private getPageSubheader() {
    return cy.get(this.SELECTORS.PAGE_SUBHEADER)
  }

  private getSearchCriteriaSection() {
    return cy.get(this.SELECTORS.SEARCH_CRITERIA_SECTION)
  }

  private getSearchControlsSection() {
    return cy.get(this.SELECTORS.SEARCH_CONTROLS_SECTION)
  }

  private getOrgIdInput() {
    return cy.get(this.SELECTORS.ORG_ID_INPUT)
  }

  private getSearchButton() {
    return cy.get(this.SELECTORS.SEARCH_BUTTON)
  }

  private getResetButton() {
    return cy.get(this.SELECTORS.RESET_BUTTON)
  }

  private getDataTable() {
    return cy.get(this.SELECTORS.DATA_TABLE)
  }

  private getTableElement() {
    return cy.get(this.SELECTORS.TABLE_ELEMENT)
  }

  private getTableHeader() {
    return cy.get(this.SELECTORS.TABLE_HEADER)
  }

  private getTableBody() {
    return cy.get(this.SELECTORS.TABLE_BODY)
  }

  private getTableRows() {
    return cy.get(this.SELECTORS.TABLE_ROWS)
  }

  private getPaginator() {
    return cy.get(this.SELECTORS.PAGINATOR)
  }
}
