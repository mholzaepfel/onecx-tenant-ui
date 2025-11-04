import { OnecxKeycloakLoginHarness } from '../harnesses/onecx-keycloak-login.harness'
import { OnecxTenantUiHarness } from '../harnesses/onecx-tenant-ui.harness'

/**
 * Waits for the tenant application to be fully loaded and ready
 */
export function waitForAppReady(): void {
  const tenantHarness = new OnecxTenantUiHarness()
  tenantHarness.shouldHaveRootComponent()
  tenantHarness.shouldHavePageHeader()

  cy.task('log', '✓ App ready')
}

/**
 * Performs Keycloak login if currently on Keycloak domain
 * @param username - The username for authentication
 * @param password - The password for authentication
 */
export function performKeycloakLoginIfNeeded(username: string, password: string): void {
  const keycloakHarness = new OnecxKeycloakLoginHarness()
  keycloakHarness.waitForFormReady()
  cy.url().then((currentUrl) => {
    if (currentUrl.includes(Cypress.env('KEYCLOAK_DOMAIN'))) {
      cy.task('log', '→ On Keycloak, performing login...')

      keycloakHarness.login(username, password)

      // Wait for redirect back to app
      cy.url().should('not.include', 'keycloak')
      cy.task('log', '✓ Redirected back to app')
    } else {
      cy.task('log', '→ Already on app')
    }
  })
}

/**
 * Validates that the current session is still valid by checking:
 * 1. No redirect to Keycloak
 * 2. App components are loaded
 */
export function validateSession(): void {
  cy.task('log', '=== SESSION VALIDATION START ===')

  cy.visit('/', { timeout: 30000 })

  // Verify we're not redirected to Keycloak
  cy.url({ timeout: 15000 }).should('not.include', 'keycloak')

  // Verify app is loaded
  waitForAppReady()

  cy.task('log', '✓ Session valid')
  cy.task('log', '=== SESSION VALIDATION END ===')
}
