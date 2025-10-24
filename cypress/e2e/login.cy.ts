import { LoginPage } from '../pages/login_page'

describe('Authentication - Login', () => {
  const loginPage = new LoginPage()

  beforeEach(() => {
    loginPage.clearSession()
    loginPage.visit()
  })

  it('LOG-001: Valid login', () => {
    loginPage.login('testvisittuzla1@gmail.com', 'pass1deba1!')

    cy.url().then((url) => {
      if (url.includes('/login')) {
        cy.url({ timeout: 10000 }).should('include', '/map')
      } else {
        cy.url().should('include', '/map')
      }
    })

    loginPage.getNavUser().should('be.visible')
  })

  it('LOG-002: Empty fields', () => {
    loginPage.getLoginButton().click()
    loginPage.getEmptyFieldsError().should('be.visible')
  })

  it('LOG-003: Invalid email format', () => {
    loginPage.login('test@com', 'Passw0rd!')
    loginPage.getErrorMessage().should('be.visible')
  })

  it('LOG-004: Wrong password', () => {
    loginPage.login('testvisittuzla1@gmail.com', 'Wrong123')
    loginPage.getErrorMessage().should('be.visible')
    cy.url().should('include', '/login')
  })

  it('LOG-005: Unregistered email', () => {
    loginPage.login('notfound@test.com', 'Passw0rd!')
    loginPage.getErrorMessage().should('be.visible')
    cy.url().should('include', '/login')
  })
})
