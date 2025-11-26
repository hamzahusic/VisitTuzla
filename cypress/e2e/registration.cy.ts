import { RegisterPage } from '../pages/register_page'

describe('Registration tests', () => {
  const registerPage = new RegisterPage()

  beforeEach(() => {
    registerPage.visit()
  })

  it('REG-001: Valid registration', () => {
    const uniqueEmail = `testuser${Date.now()}@gmail.com`

    registerPage.fillForm(
      'testuser1',
      uniqueEmail,
      'pass1deba1!',
      'pass1deba1!'
    )
    registerPage.clickRegister()

    cy.url().should('include', '/login')
  })

  it('REG-002: Empty fields not accepted', () => {
    registerPage.clickRegister()
    cy.contains('Please fill in all fields').should('be.visible')
  })

  it('REG-003: Invalid email format', () => {
    registerPage.fillForm('testemail', 'test@com', 'Passw0rd!', 'Passw0rd!')
    registerPage.clickRegister()

    cy.contains('Invalid email format').should('be.visible')
  })

  it('REG-004: Passwords do not match', () => {
    registerPage.fillForm(
      'testuser2',
      'testvisittuzla2@gmail.com',
      'pass2deba2!',
      'wrongConfirm123!'
    )
    registerPage.clickRegister()

    cy.contains('Passwords do not match').should('be.visible')
  })

  it('REG-005: Duplicate email not allowed', () => {
    registerPage.fillForm(
      'testuserduplicate',
      'testvisittuzla1@gmail.com',
      'pass1deba1!',
      'pass1deba1!'
    )
    registerPage.clickRegister()

    cy.contains(
      'Registration failed. Please try again. (Check if email already exists)'
    ).should('be.visible')
  })

  it('REG-006: Navigation to login from register', () => {
    registerPage.clickLoginLink()
    cy.url().should('include', '/login')
  })
})
