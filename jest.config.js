export default {
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.m?jsx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(msw|@mswjs|@msw|@open-draft|until-async|rettime|outvariant|headers-polyfill|is-node-process|strict-event-emitter|tough-cookie|cookie|graphql)/)'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/mocks/browser.js', '!src/__tests__/**'],
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 },
  },
}
