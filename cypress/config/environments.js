/**
 * Arquivo de configuração de ambientes
 * Para usar, configure a variável de ambiente antes de rodar os testes
 * Exemplo: export CYPRESS_ENV=production
 */

const environments = {
  development: {
    apiUrl: 'https://serverest.dev',
    timeout: 10000,
    retries: 1
  },
  staging: {
    apiUrl: 'https://serverest.dev',
    timeout: 15000,
    retries: 2
  },
  production: {
    apiUrl: 'https://api.example.com',
    timeout: 20000,
    retries: 3
  },
  // Ambiente padrão - API ServeRest
  test: {
    apiUrl: 'https://serverest.dev',
    timeout: 10000,
    retries: 2
  }
};

const currentEnv = Cypress.env('environment') || 'test';

module.exports = environments[currentEnv];
