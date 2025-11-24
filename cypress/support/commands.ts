/* eslint-disable @typescript-eslint/no-namespace */
declare global {
  namespace Cypress {
    interface Chainable {
      loginAsAdmin(): Chainable<void>
    }
  }
}

Cypress.Commands.add('loginAsAdmin', () => {
  cy.visit('/login')

  cy.get('#email').type('testvisittuzla1@gmail.com')
  cy.get('#password').type('pass1deba1!', { log: false })
  cy.contains('button', 'Login').click()

  cy.url({ timeout: 10000 }).should('contain', '/dashboard')
})
