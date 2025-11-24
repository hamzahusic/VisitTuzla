export {}

const pages = [
  { url: '/', key: 'welcome' },
  { url: '/map', key: 'map' },
  { url: '/dashboard', key: 'dashboard' },
  { url: '/get-around', key: 'getAround' },
] as const

type PageKey = (typeof pages)[number]['key']

const languages: Record<
  string,
  {
    click: string
    phrases: Record<PageKey, string>
  }
> = {
  en: {
    click: 'English',
    phrases: {
      welcome: 'The best place to learn and find out about Tuzla',
      map: 'Average Price (BAM)',
      dashboard: 'Discover amazing places in your area',
      getAround:
        'Essential tips and phrases to help you navigate Tuzla with ease.',
    },
  },

  de: {
    click: 'German',
    phrases: {
      welcome: 'Der beste Ort, um zu lernen über Tuzla und mehr',
      map: 'Durchschnittspreis (BAM)',
      dashboard: 'Entdecken Sie großartige Orte in Ihrer Nähe',
      getAround:
        'Wichtige Tipps und Redewendungen, um dich mühelos in Tuzla zurechtzufinden.',
    },
  },

  bs: {
    click: 'Bosnian',
    phrases: {
      welcome: 'Najbolje mjesto za upoznavanje i istraživanje Tuzle',
      map: 'Prosječna cijena (BAM)',
      dashboard: 'Otkrijte nevjerovatna mjesta u svojoj okolini',
      getAround: 'Osnovni savjeti i fraze za jednostavno kretanje Tuzlom.',
    },
  },
}

describe('Language Switcher (All Pages)', () => {
  Object.entries(languages).forEach(([code, lang]) => {
    describe(`Language: ${code}`, () => {
      pages.forEach(({ url, key }) => {
        it(`translates page ${url}`, () => {
          if (url === '/dashboard') {
            cy.loginAsAdmin()
          } else {
            cy.visit(url, { timeout: 15000 })
          }

          cy.get('button img[alt="English"]').click()
          cy.get(`img[alt='${lang.click}']`).first().click()

          cy.contains(lang.phrases[key]).should('be.visible')
        })
      })
    })
  })
})
