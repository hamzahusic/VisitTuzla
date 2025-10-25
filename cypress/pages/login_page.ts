export class LoginPage {
  visit(): void {
    cy.visit('/login')
  }

  clearSession(): void {
    cy.clearCookies()
    cy.clearLocalStorage()
  }

  getEmailInput(): Cypress.Chainable {
    return cy.get('#email')
  }

  getPasswordInput(): Cypress.Chainable {
    return cy.get('#password')
  }

  getLoginButton(): Cypress.Chainable {
    return cy.contains('button', 'Login')
  }

  getErrorMessage(): Cypress.Chainable {
    return cy.contains('Invalid credentials, please verify them and try again.')
  }

  getEmptyFieldsError(): Cypress.Chainable {
    return cy.contains('Please fill in both fields.')
  }

  getNavUser(): Cypress.Chainable {
    return cy.contains('nav span', 'testuser1')
  }

  login(email: string, password: string): void {
    this.getEmailInput().type(email)
    this.getPasswordInput().type(password)
    this.getLoginButton().click()
  }
}
