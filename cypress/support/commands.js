// ***********************************************
// This commands.js shows you how to create various custom commands and overwrite existing commands.
//
// For more comprehensive examples of custom commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Comando customizado para requisições GET
 * @param {string} url - URL da requisição
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiGet', (url, options = {}) => {
  return cy.request({
    method: 'GET',
    url: url,
    failOnStatusCode: false,
    ...options
  })
});

/**
 * Comando customizado para requisições POST
 * @param {string} url - URL da requisição
 * @param {object} body - Corpo da requisição
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiPost', (url, body = {}, options = {}) => {
  return cy.request({
    method: 'POST',
    url: url,
    body: body,
    failOnStatusCode: false,
    ...options
  })
});

/**
 * Comando customizado para requisições PUT
 * @param {string} url - URL da requisição
 * @param {object} body - Corpo da requisição
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiPut', (url, body = {}, options = {}) => {
  return cy.request({
    method: 'PUT',
    url: url,
    body: body,
    failOnStatusCode: false,
    ...options
  })
});

/**
 * Comando customizado para requisições PATCH
 * @param {string} url - URL da requisição
 * @param {object} body - Corpo da requisição
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiPatch', (url, body = {}, options = {}) => {
  return cy.request({
    method: 'PATCH',
    url: url,
    body: body,
    failOnStatusCode: false,
    ...options
  })
});

/**
 * Comando customizado para requisições DELETE
 * @param {string} url - URL da requisição
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiDelete', (url, options = {}) => {
  return cy.request({
    method: 'DELETE',
    url: url,
    failOnStatusCode: false,
    ...options
  })
});

/**
 * Comando para validar status code
 * @param {object} response - Resposta da requisição
 * @param {number} expectedStatus - Status code esperado
 */
Cypress.Commands.add('validateStatusCode', (response, expectedStatus) => {
  expect(response.status, `Status code should be ${expectedStatus}`).to.eq(expectedStatus);
});

/**
 * Comando para validar schema JSON
 * @param {object} response - Resposta da requisição
 * @param {object} schema - Schema esperado
 */
Cypress.Commands.add('validateSchema', (response, schema) => {
  const Ajv = require('ajv');
  const ajv = new Ajv();
  const validate = ajv.compile(schema);
  const valid = validate(response.body);
  
  if (!valid) {
    cy.log('Schema validation errors:', JSON.stringify(validate.errors));
  }
  
  expect(valid, 'Response should match schema').to.be.true;
});

/**
 * Comando para validar response time
 * @param {object} response - Resposta da requisição
 * @param {number} maxTime - Tempo máximo em ms
 */
Cypress.Commands.add('validateResponseTime', (response, maxTime) => {
  expect(response.duration, `Response time should be less than ${maxTime}ms`).to.be.lessThan(maxTime);
});

/**
 * Comando para validar headers
 * @param {object} response - Resposta da requisição
 * @param {string} headerName - Nome do header
 * @param {string} expectedValue - Valor esperado
 */
Cypress.Commands.add('validateHeader', (response, headerName, expectedValue) => {
  expect(response.headers[headerName.toLowerCase()]).to.include(expectedValue);
});

/**
 * Comando para extrair valor do response body
 * @param {object} response - Resposta da requisição
 * @param {string} path - Caminho do valor (ex: 'data.id')
 */
Cypress.Commands.add('extractValue', (response, path) => {
  const value = path.split('.').reduce((obj, key) => obj?.[key], response.body);
  return cy.wrap(value);
});

/**
 * Comando para fazer requisição com autenticação
 * @param {string} method - Método HTTP
 * @param {string} url - URL da requisição
 * @param {string} token - Token de autenticação
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiRequestWithAuth', (method, url, token, options = {}) => {
  return cy.request({
    method: method,
    url: url,
    headers: {
      'Authorization': `Bearer ${token}`,
      ...options.headers
    },
    failOnStatusCode: false,
    ...options
  });
});

/**
 * Comando para fazer requisição com autenticação
 * @param {string} method - Método HTTP
 * @param {string} url - URL da requisição
 * @param {string} body - Corpo da requisição
 */
Cypress.Commands.add('apiRequest', (method, url, body = {}) => {
  return cy.request({
    method,
    url: `${Cypress.env('API_URL')}${url}`,
    headers: {
      Authorization: `Bearer ${Cypress.env('TOKEN')}`
    },
    failOnStatusCode: false,
    body
  });
})