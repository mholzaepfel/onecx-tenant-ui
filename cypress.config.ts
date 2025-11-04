import { defineConfig } from 'cypress'

// Environment-specific configurations
const environments = {
  dev: {
    baseUrl: 'https://dev.one-cx.org/newShell/admin/tenant',
    env: {
      KEYCLOAK_DOMAIN: 'onecx-infra-keycloak-dev.dev.one-cx.org',
      KEYCLOAK_REALM: 'onecx',
      TENANT_PATH: '/newShell/admin/tenant',
      DEFAULT_USER: 'onecx',
      DEFAULT_PASSWORD: 'onecx',
      USE_REAL_API: true,
      SKIP_AUTH: false
    }
  }
}

// Get environment from command line or default to 'dev'
const environment = process.env['CYPRESS_ENV'] || 'dev'
const config = environments[environment as keyof typeof environments] || environments.dev

export default defineConfig({
  e2e: {
    ...config,

    chromeWebSecurity: false,
    modifyObstructiveCode: true,

    defaultCommandTimeout: 15000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    pageLoadTimeout: 45000,

    retries: {
      runMode: 2,
      openMode: 0
    },

    setupNodeEvents(on, config) {
      // Task für Debug-Ausgaben
      on('task', {
        log(message) {
          console.log(message)
          return null
        }
      })

      return config
    },

    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.ts'
  }
})
