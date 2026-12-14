describe('Listado de entrenamientos', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('muestra los entrenamientos disponibles con su información', () => {
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 8)
    cy.get('[data-testid="tarjeta-entrenamiento"]')
      .first()
      .within(() => {
        cy.contains('h3', 'Trote suave')
        cy.contains('Cardio')
        cy.contains('30 min')
      })
  })

  it('filtra por categoría y busca por nombre', () => {
    cy.get('#categoria').select('Fuerza')
    cy.get('[data-testid="total-resultados"]').should('contain', '3 entrenamientos')
    cy.get('[data-testid="tarjeta-entrenamiento"]').each(($tarjeta) => {
      cy.wrap($tarjeta).should('contain', 'Fuerza')
    })

    cy.get('#busqueda').type('core')
    cy.get('[data-testid="tarjeta-entrenamiento"]').should('have.length', 1).and('contain', 'Core y abdomen')

    cy.get('#busqueda').clear()
    cy.get('#busqueda').type('natación')
    cy.contains('No hay entrenamientos que coincidan con la búsqueda.')
  })
})
