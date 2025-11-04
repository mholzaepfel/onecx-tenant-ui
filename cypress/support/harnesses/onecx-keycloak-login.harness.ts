export class OnecxKeycloakLoginHarness {
  private readonly SELECTORS = {
    USERNAME_INPUT: '#username',
    PASSWORD_INPUT: '#password',
    LOGIN_BUTTON: '#kc-login',
    FORM: '#kc-form-login',
    PAGE_TITLE: '#kc-page-title'
  }

  // Wait for the login form to be ready
  waitForFormReady() {
    // Wait for the form container
    cy.get(this.SELECTORS.FORM).should('exist').and('be.visible')

    // Wait for username field
    cy.get(this.SELECTORS.USERNAME_INPUT).should('exist').and('be.visible').and('not.be.disabled')

    // Wait for password field
    cy.get(this.SELECTORS.PASSWORD_INPUT).should('exist').and('be.visible').and('not.be.disabled')

    // Wait for login button
    cy.get(this.SELECTORS.LOGIN_BUTTON).should('exist').and('be.visible').and('not.be.disabled')

    return this
  }

  // Perform login action
  performLogin(username: string, password: string) {
    // Clear and type username
    this.getUsernameInput().clear().type(username, { delay: 50 }).should('have.value', username)

    // Clear and type password
    this.getPasswordInput().clear().type(password, { delay: 50 }).should('have.value', password)

    // Click login button
    this.getLoginButton().click()

    return this
  }

  // Complete login flow
  login(username: string, password: string) {
    this.shouldBeOnLoginPage()
    this.waitForFormReady()
    this.performLogin(username, password)
    return this
  }

  // Get form elements
  private getUsernameInput() {
    return cy.get(this.SELECTORS.USERNAME_INPUT)
  }

  private getPasswordInput() {
    return cy.get(this.SELECTORS.PASSWORD_INPUT)
  }

  private getLoginButton() {
    return cy.get(this.SELECTORS.LOGIN_BUTTON)
  }

  private getPageTitle() {
    return cy.get(this.SELECTORS.PAGE_TITLE)
  }

  // Verify we're on the login page
  private shouldBeOnLoginPage() {
    this.getPageTitle().should('exist').and('be.visible').and('contain.text', 'Sign in to your account')

    return this
  }
}
