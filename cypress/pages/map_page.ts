export class MapPage {
  visit() {
    cy.visit('/map')
  }

  search(name: string) {
    cy.get('#searchBarInput').clear().type(name)
  }

  verifyListContains(name: string) {
    cy.contains(name).should('be.visible')
  }
}
