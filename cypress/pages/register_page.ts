export class RegisterPage {
  visit(): void {
    cy.visit('/register')
  }

  getNameInput(): Cypress.Chainable {
    return cy.get('#username')
  }

  getEmailInput(): Cypress.Chainable {
    return cy.get('#email')
  }

  getPasswordInput(): Cypress.Chainable {
    return cy.get('#password')
  }

  getConfirmPasswordInput(): Cypress.Chainable {
    return cy.get('#confirmPassword')
  }

  getRegisterButton(): Cypress.Chainable {
    return cy.contains('button', 'Register')
  }

  getLoginLink(): Cypress.Chainable {
    return cy.contains('Login')
  }

  fillForm(
    name?: string,
    email?: string,
    password?: string,
    confirmPassword?: string
  ): void {
    if (name) this.getNameInput().type(name)
    if (email) this.getEmailInput().type(email)
    if (password) this.getPasswordInput().type(password)
    if (confirmPassword) this.getConfirmPasswordInput().type(confirmPassword)
  }

  clickRegister(): void {
    this.getRegisterButton().click()
  }

  clickLoginLink(): void {
    this.getLoginLink().click()
  }
}
