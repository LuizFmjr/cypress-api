// ***********************************************************
// This support file is processed and loaded automatically before test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
import 'cypress-mochawesome-reporter/register';

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Configuração global para testes de API
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});

// Configurar headers padrão para todas as requisições
beforeEach(() => {
  cy.log('Iniciando teste de API');
});

afterEach(function() {
  if (this.currentTest.state === 'failed') {
    cy.log(`Teste falhou: ${this.currentTest.title}`);
  }
});
