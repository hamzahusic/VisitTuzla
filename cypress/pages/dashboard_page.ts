export class DashboardPage {
  visit() {
    cy.visit('/dashboard')
    cy.get('.loader', { timeout: 15000 }).should('not.exist')
  }

  waitForCardsToLoad() {
    cy.get('.card, .grid', { timeout: 15000 }).should('exist')
  }

  goToNextPage() {
    cy.contains('button', 'Next').click()
  }

  findCardOnPage(estName: string) {
    return cy.get('.card').filter((_, el) => {
      return el.innerText.includes(estName)
    })
  }

  findAndDeleteEstablishment(estName: string) {
    cy.intercept('DELETE', '/rest/v1/establishments*').as('deleteEst')
    cy.get('input[placeholder="Search establishments by name..."]')
      .clear()
      .type(estName, { delay: 0 })

    cy.contains('div.font-semibold', estName, { timeout: 10000 })
      .parents('div.rounded-xl')
      .within(() => {
        cy.get('svg.lucide-trash-2').click({ force: true })
      })

    cy.contains('button', 'Delete').click()
    cy.wait('@deleteEst')
  }
}
