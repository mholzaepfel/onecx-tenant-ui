import { performKeycloakLoginIfNeeded, waitForAppReady, validateSession } from './helpers/auth.helpers'

declare global {
  namespace Cypress {
    interface Chainable {
      loginToOneCX(username: string, password: string): Chainable<void>
    }
  }
}

Cypress.Commands.add('loginToOneCX', (username: string, password: string) => {
  if (!username || !password) {
    throw new Error('Username and password are required')
  }

  cy.session(
    { username, password },
    () => {
      cy.task('log', `=== SESSION CREATION START (${username}) ===`)

      // Visit the app
      cy.visit('/')

      // Handle Keycloak login if redirected
      performKeycloakLoginIfNeeded(username, password)

      // Wait for app to be ready
      waitForAppReady()

      cy.task('log', '✓ Login successful!')
      cy.task('log', `=== SESSION CREATION END ===`)
    },
    {
      validate() {
        validateSession()
      }
    }
  )
})
