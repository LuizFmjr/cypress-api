# Framework de Automação de API com Cypress

Framework completo para testes de automação de API utilizando Cypress com a API **ServeRest**.

> **ServeRest** é uma API REST gratuita que simula uma loja virtual com intuito de servir de material de estudos de testes de API.
> Documentação: https://serverest.dev

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🚀 Instalação

1. Clone o repositório ou navegue até a pasta do projeto

2. Instale as dependências:
```bash
npm install
```

## 📁 Estrutura do Projeto

```
cypress/
├── e2e/
│   └── api/
│       ├── usuarios.cy.js        # Testes de usuários (ServeRest)
│       ├── login.cy.js           # Testes de autenticação
│       ├── produtos.cy.js        # Testes de produtos
│       ├── users.cy.js           # Exemplo com JSONPlaceholder
│       ├── posts.cy.js           # Exemplo com JSONPlaceholder
│       └── comments.cy.js        # Exemplo com JSONPlaceholder
├── fixtures/
│   ├── test-data.json           # Dados de teste
│   └── schemas.js               # Schemas JSON para validação
├── support/
│   ├── commands.js              # Comandos customizados
│   ├── e2e.js                   # Configurações globais
│   └── api-helper.js            # Helpers para testes de API
├── config/
│   ├── environments.js          # Configurações de ambientes
│   └── env.config.js            # Variáveis de ambiente
├── reports/                     # Relatórios de execução
├── screenshots/                 # Screenshots de falhas
└── videos/                      # Vídeos das execuções

cypress.config.js                # Configuração principal do Cypress
package.json                     # Dependências e scripts
```

## 🎯 Comandos Customizados

O framework possui comandos customizados para facilitar os testes:

### Requisições HTTP
```javascript
cy.apiGet(url, options)          // Requisição GET
cy.apiPost(url, body, options)   // Requisição POST
cy.apiPut(url, body, options)    // Requisição PUT
cy.apiPatch(url, body, options)  // Requisição PATCH
cy.apiDelete(url, options)       // Requisição DELETE
cy.apiRequestWithAuth(method, url, token, options) // Com autenticação
```

### Validações
```javascript
cy.validateStatusCode(response, expectedStatus)
cy.validateSchema(response, schema)
cy.validateResponseTime(response, maxTime)
cy.validateHeader(response, headerName, expectedValue)
cy.extractValue(response, path)
```

## 🧪 Executando os Testes

### Modo Interativo (Cypress UI)
```bash
npm run cy:open
```

### Modo Headless (CLI)
```bash
npm test                    # Executa todos os testes
npm run test:chrome         # Executa no Chrome
npm run test:firefox        # Executa no Firefox
npm run test:api            # Executa apenas testes de API
npm run test:headed         # Executa com navegador visível
```

### Com Relatórios
```bash
npm run report
```

## 📝 Escrevendo Testes

### Exemplo Básico - ServeRest API
```javascript
describe('API - Testes de Usuários', () => {
  
  it('Deve criar um novo usuário', () => {
    const timestamp = Date.now();
    const newUser = {
      nome: 'João Silva',
      email: `joao.${timestamp}@qa.com.br`,
      password: 'senha123',
      administrador: 'true'
    };
    
    cy.apiPost('/usuarios', newUser).then((response) => {
      cy.validateStatusCode(response, 201);
      expect(response.body).to.have.property('_id');
      expect(response.body.message).to.equal('Cadastro realizado com sucesso');
    });
  });

  it('Deve fazer login com sucesso', () => {
    const loginData = {
      email: 'fulano@qa.com',
      password: 'teste'
    };
    
    cy.apiPost('/login', loginData).then((response) => {
      cy.validateStatusCode(response, 200);
      expect(response.body).to.have.property('authorization');
      expect(response.body.authorization).to.include('Bearer');
    });
  });

});
```

### Usando Helpers
```javascript
const ApiHelper = require('../../support/api-helper');

it('Deve validar estrutura do usuário', () => {
  cy.apiGet('/usuarios').then((response) => {
    expect(response.body.usuarios).to.be.an('array');
    
    if (response.body.usuarios.length > 0) {
      const requiredFields = ['nome', 'email', 'password', 'administrador', '_id'];
      ApiHelper.validateRequiredFields({ body: response.body.usuarios[0] }, requiredFields);
    }
  });
});
```

### Validação de Schema
```javascript
const { userSchema, cadastroSuccessSchema } = require('../../fixtures/schemas');

it('Deve validar schema ao criar usuário', () => {
  const timestamp = Date.now();
  const newUser = {
    nome: 'Usuario Teste',
    email: `teste.${timestamp}@qa.com.br`,
    password: 'senha123',
    administrador: 'true'
  };
  
  cy.apiPost('/usuarios', newUser).then((response) => {
    cy.validateSchema(response, cadastroSuccessSchema);
  });
});
```

### Usando Fixtures
```javascript
it('Deve usar dados da fixture', () => {
  cy.fixture('test-data').then((data) => {
    const timestamp = Date.now();
    const user = {
      ...data.users[0],
      email: `fixture.${timestamp}@qa.com.br`
    };
    
    cy.apiPost('/usuarios', user).then((response) => {
      cy.validateStatusCode(response, 201);
    });
  });
});
```

### Dados Fake com Faker
```javascript
const ApiHelper = require('../../support/api-helper');

it('Deve criar usuário com dados fake', () => {
  const fakeData = ApiHelper.generateFakeData();
  const timestamp = Date.now();
  
  const newUser = {
    nome: fakeData.name,
    email: `fake.${timestamp}@qa.com.br`,
    password: 'senha123',
    administrador: 'false'
  };
  
  cy.apiPost('/usuarios', newUser).then((response) => {
    cy.validateStatusCode(response, 201);
  });
});
```

### Testes com Autenticação
```javascript
it('Deve criar produto com token de autenticação', () => {
  // Primeiro faz login
  cy.apiPost('/login', {
    email: 'admin@qa.com.br',
    password: 'senha123'
  }).then((loginResponse) => {
    const token = loginResponse.body.authorization;
    
    // Usa o token para criar produto
    const timestamp = Date.now();
    cy.apiPost('/produtos', {
      nome: `Produto ${timestamp}`,
      preco: 100,
      descricao: 'Produto teste',
      quantidade: 10
    }, {
      headers: { 'Authorization': token }
    }).then((response) => {
      cy.validateStatusCode(response, 201);
    });
  });
});
```

## 🔧 Configuração de Ambientes

Edite o arquivo [cypress/config/environments.js](cypress/config/environments.js) para configurar diferentes ambientes:

```javascript
const environments = {
  development: {
    apiUrl: 'http://localhost:3000',
    timeout: 10000
  },
  test: {
    apiUrl: 'https://serverest.dev',
    timeout: 10000
  },
  production: {
    apiUrl: 'https://api.example.com',
    timeout: 20000
  }
};
```

Para executar em um ambiente específico:
```bash
npx cypress run --env environment=production
```

## 📊 Relatórios

Os relatórios são gerados automaticamente em `cypress/reports/` quando você executa:
```bash
npm run report
```

## 🛠️ Helpers Disponíveis

### ApiHelper
- `validateIsArray(response)` - Valida se é array
- `validateIsObject(response)` - Valida se é objeto
- `validateArrayNotEmpty(response)` - Valida array não vazio
- `validateRequiredFields(response, fields)` - Valida campos obrigatórios
- `validateFieldType(response, field, type)` - Valida tipo do campo
- `validateEmail(email)` - Valida formato de email
- `validateUrl(url)` - Valida URL
- `validateDateFormat(dateString, format)` - Valida formato de data
- `generateFakeData()` - Gera dados fake usando Faker

## 📚 Boas Práticas

1. **Organize seus testes** por funcionalidade/endpoint
2. **Use comandos customizados** para evitar repetição
3. **Valide sempre o status code** antes de outras validações
4. **Use schemas** para validar estrutura de dados
5. **Mantenha os testes independentes** uns dos outros
6. **Use fixtures** para dados de teste reutilizáveis
7. **Documente testes complexos** com comentários
8. **Use dados fake** do Faker para testes mais realistas

## 🔒 Segurança

- Nunca commite credenciais no código
- Use variáveis de ambiente para dados sensíveis
- Crie um arquivo `cypress.env.json` (não commitado) para configurações locais

Exemplo de `cypress.env.json`:
```json
{
  "API_TOKEN": "seu-token-aqui",
  "API_USERNAME": "seu-usuario",
  "API_PASSWORD": "sua-senha"
}
```

## 🤝 Contribuindo

1. Crie testes descritivos e auto-explicativos
2. Mantenha a consistência no padrão de código
3. Documente novos helpers e comandos
4. Execute os testes antes de commitar

## 📄 Licença

ISC

## 📞 Suporte

Para dúvidas ou problemas, consulte a [documentação oficial do Cypress](https://docs.cypress.io/).

## 🎓 Recursos Adicionais

- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress API Testing](https://docs.cypress.io/guides/end-to-end-testing/writing-your-first-end-to-end-test)
- [Faker.js Documentation](https://fakerjs.dev/)
- [JSON Schema Validation](https://ajv.js.org/)
- [ServeRest - Documentação](https://serverest.dev)
- [ServeRest - GitHub](https://github.com/ServeRest/ServeRest)

## 📋 API ServeRest - Endpoints Disponíveis

### Usuários (`/usuarios`)
- **GET** `/usuarios` - Lista todos os usuários
- **GET** `/usuarios/{_id}` - Busca usuário por ID
- **POST** `/usuarios` - Cadastra novo usuário
- **PUT** `/usuarios/{_id}` - Atualiza usuário
- **DELETE** `/usuarios/{_id}` - Exclui usuário

**Schema de Usuário:**
```json
{
  "nome": "string",
  "email": "string",
  "password": "string",
  "administrador": "true" | "false"
}
```

### Login (`/login`)
- **POST** `/login` - Realiza autenticação

**Schema de Login:**
```json
{
  "email": "string",
  "password": "string"
}
```

### Produtos (`/produtos`)
- **GET** `/produtos` - Lista todos os produtos
- **GET** `/produtos/{_id}` - Busca produto por ID
- **POST** `/produtos` - Cadastra novo produto (requer autenticação admin)
- **PUT** `/produtos/{_id}` - Atualiza produto (requer autenticação admin)
- **DELETE** `/produtos/{_id}` - Exclui produto (requer autenticação admin)

**Schema de Produto:**
```json
{
  "nome": "string",
  "preco": number,
  "descricao": "string",
  "quantidade": number
}
```

### Carrinhos (`/carrinhos`)
- **GET** `/carrinhos` - Lista todos os carrinhos
- **GET** `/carrinhos/{_id}` - Busca carrinho por ID
- **POST** `/carrinhos` - Cadastra novo carrinho (requer autenticação)
- **DELETE** `/carrinhos/concluir-compra` - Conclui compra
- **DELETE** `/carrinhos/cancelar-compra` - Cancela compra
