interface EstablishmentFormData {
  name: string
  type: string
  address: string
  openingTime: string
  closingTime: string
  avgPrice: string
  description: string
  latitude: string
  longitude: string
}

export class AddEstablishmentPage {
  visit() {
    cy.visit('/dashboard/add')
  }

  fillForm(data: EstablishmentFormData) {
    cy.get('#name').type(data.name)
    cy.get('#type').type(data.type)
    cy.get('#address').type(data.address)

    cy.get('#open_time').type(data.openingTime)
    cy.get('#close_time').type(data.closingTime)

    cy.get('#average_price').clear().type(data.avgPrice)

    cy.get('#description').type(data.description)

    cy.get('#latitude').type(data.latitude)
    cy.get('#longitude').type(data.longitude)
  }

  uploadImage() {
    const fileName = 'test.png'

    cy.get('#image-upload').selectFile(`cypress/fixtures/${fileName}`, {
      force: true,
    })
  }

  submit() {
    cy.contains('button', 'Create Establishment').click()
  }
}
