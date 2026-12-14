# FitTrack

Aplicación para seguimiento de entrenamientos hecha en React para Desarrollo Frontend II (PFY2202). Se pueden ver los entrenamientos disponibles, revisar el detalle de cada uno y armar un plan propio registrando las sesiones realizadas.

El backend es un mock hecho con MSW:

- REST (`/api/entrenamientos`) para listar los entrenamientos con título, duración, categoría y nivel.
- GraphQL (`/graphql`) para consultar los ejercicios, repeticiones y calorías de cada entrenamiento.

## Tecnologías

- React + Vite
- React Router
- MSW
- Jest y React Testing Library
- Cypress
- ESLint

## Cómo ejecutar

```bash
npm install
npm run dev
```

## Pruebas

```bash
npm run lint            # ESLint
npm test                # pruebas unitarias
npm run test:coverage   # pruebas unitarias con cobertura
npm run e2e             # levanta el sitio y corre Cypress
```

Cobertura obtenida: 98,6 % de sentencias, 98,3 % de funciones y 100 % de líneas.

Las capturas y los resultados de las pruebas están en `docs/evidencia`.

## Autor

Matías Mejías
