// Arquivo para armazenar variáveis de ambiente
// Crie um arquivo cypress.env.json na raiz do projeto para sobrescrever estes valores
// IMPORTANTE: Não commitar cypress.env.json com dados sensíveis

module.exports = {
  // URLs base para diferentes ambientes
  API_BASE_URL: 'https://serverest.dev',
  
  // Timeouts
  API_TIMEOUT: 10000,
  
  // Credenciais (usar variáveis de ambiente em produção)
  API_USERNAME: '',
  API_PASSWORD: '',
  API_TOKEN: '',
  
  // Configurações de teste
  RETRY_ATTEMPTS: 2,
  LOG_LEVEL: 'debug'
};
