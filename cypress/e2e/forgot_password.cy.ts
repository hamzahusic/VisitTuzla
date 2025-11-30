import ForgotPasswordPage from '../pages/forgot_password_page'

describe('Forgot Password Tests', () => {
  beforeEach(() => {
    ForgotPasswordPage.visit()
  })

  it('FP-001 Valid email request', () => {
    const email = 'testvisittuzla1@gmail.com'

    ForgotPasswordPage.typeEmail(email)
    ForgotPasswordPage.clickSubmit()

    ForgotPasswordPage.confirmationMessage(email).should('be.visible', {
      timeout: 5000,
    })
  })

  it('FP-002 Empty email disables button', () => {
    // Ne unosimo ništa u polje email
    cy.get('#email').clear()

    // Provjera da je dugme disableano
    cy.contains('Send to email').should('be.disabled')
  })

  it('FP-003 Invalid email format', () => {
    const invalidEmail = 'test@com'

    cy.on('window:alert', (text) => {
      expect(text).to.equal('No user found with this email address.')
    })

    ForgotPasswordPage.typeEmail(invalidEmail)
    ForgotPasswordPage.clickSubmit()

    ForgotPasswordPage.confirmationMessage(invalidEmail).should('not.exist')
  })

  it('FP-004 Unregistered email', () => {
    const unregisteredEmail = 'notfound@test.com'

    cy.on('window:alert', (text) => {
      expect(text).to.equal('No user found with this email address.')
    })

    ForgotPasswordPage.typeEmail(unregisteredEmail)
    ForgotPasswordPage.clickSubmit()

    ForgotPasswordPage.confirmationMessage(unregisteredEmail).should(
      'not.exist'
    )
  })

  it('FP-005 Back to login navigation', () => {
    ForgotPasswordPage.clickBackToLogin()

    cy.url().should('include', '/login')
  })
})
