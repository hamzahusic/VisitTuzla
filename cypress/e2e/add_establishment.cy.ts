import { AddEstablishmentPage } from '../pages/add_establishment_page'
import { MapPage } from '../pages/map_page'
import { DashboardPage } from '../pages/dashboard_page'

const addPage = new AddEstablishmentPage()
const mapPage = new MapPage()
const dashboardPage = new DashboardPage()

describe('Admin creates, verifies and deletes establishment', () => {
  const establishment = {
    name: 'Test Place ' + Date.now(),
    type: 'caffe',
    address: 'Test Street 123',
    openingTime: '08:00',
    closingTime: '22:00',
    avgPrice: '10',
    description: 'Automated test description',
    latitude: '40.7128',
    longitude: '-74.0060',
  }

  it('Creates establishment via admin panel', () => {
    cy.loginAsAdmin()

    addPage.visit()
    addPage.fillForm(establishment)
    addPage.uploadImage()
    addPage.submit()

    cy.reload()

    cy.on('window:alert', (text) => {
      expect(text).to.equal('Establishment created!')
    })
  })

  it('Validates establishment on map', () => {
    mapPage.visit()

    mapPage.search(establishment.name)
    mapPage.verifyListContains(establishment.name)
  })

  it('Deletes the created establishment', () => {
    cy.loginAsAdmin()

    dashboardPage.visit()

    dashboardPage.findAndDeleteEstablishment(establishment.name)
  })

  it('Checks that establishment no longer exists on map', () => {
    mapPage.visit()
    mapPage.search(establishment.name)
    cy.contains('No establishment').should('be.visible')
  })
})
