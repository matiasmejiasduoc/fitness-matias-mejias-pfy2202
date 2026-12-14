describe('Mi plan de entrenamiento', () => {
  it('agrega entrenamientos al plan desde el detalle', () => {
    cy.visit('/entrenamientos/1')
    cy.contains('button', 'Agregar a mi plan').click()
    cy.contains('button', 'Ya está en tu plan').should('be.disabled')

    cy.visit('/entrenamientos/5')
    cy.contains('button', 'Agregar a mi plan').click()

    cy.get('[data-testid="link-mi-plan"]').should('contain', 'Mi plan (2)').click()
    cy.get('[data-testid="fila-plan"]').should('have.length', 2)
    cy.contains('[data-testid="fila-plan"]', 'Trote suave')
    cy.contains('[data-testid="fila-plan"]', 'Yoga para la mañana')
  })

  it('registra sesiones y quita entrenamientos del plan', () => {
    cy.visit('/entrenamientos/3')
    cy.contains('button', 'Agregar a mi plan').click()
    cy.get('[data-testid="link-mi-plan"]').click()

    cy.get('[data-testid="total-sesiones"]').should('have.text', '0')
    cy.contains('button', 'Registrar sesión').click()
    cy.contains('button', 'Registrar sesión').click()
    cy.get('[data-testid="total-sesiones"]').should('have.text', '2')
    cy.contains('40 min')
    cy.get('[data-testid="fila-plan"]').should('not.contain', 'Sin registros')

    cy.reload()
    cy.get('[data-testid="total-sesiones"]').should('have.text', '2')

    cy.contains('button', 'Quitar').click()
    cy.contains('Todavía no agregas entrenamientos a tu plan.')
    cy.get('[data-testid="link-mi-plan"]').should('contain', 'Mi plan (0)')
  })
})
