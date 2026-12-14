describe('Detalle de un entrenamiento', () => {
  it('abre el detalle desde el listado y muestra ejercicios y calorías', () => {
    cy.visit('/')
    cy.contains('[data-testid="tarjeta-entrenamiento"]', 'Piernas y glúteos').contains('Ver detalle').click()

    cy.location('pathname').should('eq', '/entrenamientos/4')
    cy.contains('h1', 'Piernas y glúteos')
    cy.contains('Fuerza · 50 min · Intermedio')
    cy.get('[data-testid="calorias"]').should('contain', '410 kcal')
    cy.get('table tbody tr').should('have.length', 4)
    cy.contains('td', 'Peso muerto rumano')

    cy.contains('← Volver').click()
    cy.contains('h1', 'Entrenamientos')
  })

  it('muestra un mensaje cuando el entrenamiento no existe', () => {
    cy.visit('/entrenamientos/999')
    cy.get('[role="alert"]').should('contain', 'El entrenamiento que buscas no existe.')
    cy.contains('Volver a entrenamientos').click()
    cy.location('pathname').should('eq', '/')
  })
})
