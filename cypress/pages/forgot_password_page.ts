class ForgotPasswordPage {
  visit() {
    cy.visit('/forgot-password')
  }

  typeEmail(email: string) {
    cy.get('#email').clear().type(email)
  }

  getSubmitButton() {
    return cy.contains('Send to email')
  }

  clickSubmit() {
    cy.contains('button', 'Send to email').click()
  }

  clickBackToLogin() {
    cy.contains('Back to login').click()
  }

  confirmationMessage(email: string) {
    const expected = `Password reset link was sent to ${email}!`
    return cy.contains(expected)
  }

  errorMessage() {
    return cy.get('.error-message')
  }

  submitButton() {
    return cy.get('button[type="submit"]')
  }
}

export default new ForgotPasswordPage()
