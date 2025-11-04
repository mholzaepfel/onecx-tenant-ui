import './commands'

// Basic error handling
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore common errors that don't affect tests
  if (
    err.message.includes('ResizeObserver') ||
    err.message.includes('keycloak') ||
    err.message.includes('Non-Error promise rejection')
  ) {
    return false
  }
  return true
})

beforeEach(() => {
  cy.viewport(1920, 1080)
})
