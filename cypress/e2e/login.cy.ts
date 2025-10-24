describe('Authentication - Login', () => {
  beforeEach(() => {
    // očisti prethodnu sesiju
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit('/login')
  })

  it('LOG-001: Valid login', () => {
    cy.get('#email').type('testvisittuzla1@gmail.com')
    cy.get('#password').type('pass1deba1!')
    cy.contains('button', 'Login').click()

    cy.url().then((url) => {
      if (url.includes('/login')) {
        cy.url({ timeout: 10000 }).should('include', '/map')
      } else {
        cy.url().should('include', '/map')
      }
    })

    cy.contains('nav span', 'testuser1').should('be.visible')
  })

  it('LOG-002: Empty fields', () => {
    cy.contains('button', 'Login').click()
    cy.contains('Please fill in both fields.').should('be.visible')
  })

  it('LOG-003: Invalid email format', () => {
    cy.get('#email').type('test@com')
    cy.get('#password').type('Passw0rd!')
    cy.contains('button', 'Login').click()
    cy.contains(
      'Invalid credentials, please verify them and try again.'
    ).should('be.visible')
  })

  it('LOG-004: Wrong password', () => {
    cy.get('#email').type('testvisittuzla1@gmail.com')
    cy.get('#password').type('Wrong123')
    cy.contains('button', 'Login').click()
    cy.contains(
      'Invalid credentials, please verify them and try again.'
    ).should('be.visible')
    cy.url().should('include', '/login')
  })

  it('LOG-005: Unregistered email', () => {
    cy.get('#email').type('notfound@test.com')
    cy.get('#password').type('Passw0rd!')
    cy.contains('button', 'Login').click()
    cy.contains(
      'Invalid credentials, please verify them and try again.'
    ).should('be.visible')
    cy.url().should('include', '/login')
  })
})
