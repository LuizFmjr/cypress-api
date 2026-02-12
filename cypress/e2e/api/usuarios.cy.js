/// <reference types="cypress" />

const ApiHelper = require('../../support/api-helper');
const { userSchema, cadastroSuccessSchema, getUsersResponseSchema } = require('../../fixtures/schemas');

describe('API ServeRest - Testes de Usuários', () => {
  
  let userId;

  describe('GET /usuarios', () => {
    
    it('Deve retornar lista de usuários com sucesso', () => {
      cy.apiGet('/usuarios').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('quantidade');
        expect(response.body).to.have.property('usuarios');
        expect(response.body.usuarios).to.be.an('array');
        expect(response.headers['content-type']).to.include('application/json');
        expect(response.duration).to.be.lessThan(3000);
      });
    });

    it('Deve retornar todos os campos esperados para cada usuário', () => {
      cy.apiGet('/usuarios').then((response) => {
        expect(response.status).to.eq(200);
        
        if (response.body.usuarios.length > 0) {
          const requiredFields = ['nome', 'email', 'password', 'administrador', '_id'];
          
          response.body.usuarios.forEach(user => {
            requiredFields.forEach(field => {
              expect(user).to.have.property(field);
            });
          });
        }
      });
    });

    it('Deve validar tipos de dados dos campos', () => {
      cy.apiGet('/usuarios').then((response) => {
        expect(response.status).to.eq(200);
        
        if (response.body.usuarios.length > 0) {
          const firstUser = response.body.usuarios[0];
          
          expect(firstUser.nome).to.be.a('string');
          expect(firstUser.email).to.be.a('string');
          expect(firstUser.password).to.be.a('string');
          expect(firstUser.administrador).to.be.a('string');
          expect(firstUser._id).to.be.a('string');
          
          // Valida que administrador é 'true' ou 'false'
          expect(['true', 'false']).to.include(firstUser.administrador);
          
          // Valida formato de email
          ApiHelper.validateEmail(firstUser.email);
        }
      });
    });

    it('Deve filtrar usuários por nome', () => {
      cy.apiGet('/usuarios', { qs: { nome: 'Fulano' } }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('usuarios');
      });
    });

    it('Deve filtrar usuários por email', () => {
      cy.apiGet('/usuarios', { qs: { email: 'fulano@qa.com' } }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('usuarios');
      });
    });

    it('Deve filtrar usuários administradores', () => {
      cy.apiGet('/usuarios', { qs: { administrador: 'true' } }).then((response) => {
        expect(response.status).to.eq(200);
        
        if (response.body.usuarios.length > 0) {
          response.body.usuarios.forEach(user => {
            expect(user.administrador).to.equal('true');
          });
        }
      });
    });

  });

  describe('POST /usuarios', () => {
    
    it('Deve criar um novo usuário com sucesso', () => {
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Teste Automatizado',
        email: `teste.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'true'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        expect(response.status).to.eq(201);
        
        // Valida que retornou mensagem e _id
        expect(response.body).to.have.property('message');
        expect(response.body).to.have.property('_id');
        expect(response.body.message).to.equal('Cadastro realizado com sucesso');
        
        // Salva o ID para usar em outros testes
        userId = response.body._id;
      });
    });

    it('Deve criar usuário não administrador', () => {
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Comum',
        email: `comum.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'false'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      });
    });

    it('Deve criar usuário com dados gerados pelo Faker', () => {
      const fakeData = ApiHelper.generateFakeData();
      const timestamp = Date.now();
      
      const newUser = {
        nome: fakeData.name,
        email: `fake.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'true'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property('_id');
      });
    });

    it('Não deve permitir cadastrar usuário com email duplicado', () => {
      // Primeiro cria um usuário
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Duplicado',
        email: `duplicado.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'false'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        expect(response.status).to.eq(201);
        
        // Tenta criar outro usuário com o mesmo email
        cy.apiPost('/usuarios', newUser).then((response2) => {
          expect(response2.status).to.eq(400);
          expect(response2.body.message).to.equal('Este email já está sendo usado');
        });
      });
    });

    it('Deve validar campos obrigatórios', () => {
      const invalidUser = {
        nome: 'Usuario Sem Email'
        // Faltando email, password e administrador
      };
      
      cy.apiPost('/usuarios', invalidUser).then((response) => {
        expect(response.status).to.eq(400);
      });
    });

  });

  describe('GET /usuarios/:id', () => {
    
    before(() => {
      // Cria um usuário para usar nos testes
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Para Busca',
        email: `busca.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'true'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        userId = response.body._id;
      });
    });

    it('Deve retornar um usuário específico por ID', () => {
      cy.apiGet(`/usuarios/${userId}`).then((response) => {
        expect(response.status).to.eq(200);
        
        // Valida campos obrigatórios
        const requiredFields = ['nome', 'email', 'password', 'administrador', '_id'];
        ApiHelper.validateRequiredFields(response, requiredFields);
        
        // Valida que o ID corresponde
        expect(response.body._id).to.equal(userId);
      });
    });
  });


  describe('PUT /usuarios/:id', () => {
    
    let userIdForUpdate;

    before(() => {
      // Cria um usuário para atualizar
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Para Atualizar',
        email: `atualizar.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'false'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        userIdForUpdate = response.body._id;
      });
    });

    it('Deve atualizar um usuário existente', () => {
      const timestamp = Date.now();
      const updatedUser = {
        nome: 'Usuario Atualizado',
        email: `atualizado.${timestamp}@qa.com.br`,
        password: 'novaSenha123',
        administrador: 'true'
      };
      
      cy.apiPut(`/usuarios/${userIdForUpdate}`, updatedUser).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.equal('Registro alterado com sucesso');
      });
    });

    it('Deve criar novo usuário se ID não existir', () => {
      const timestamp = Date.now();
      const newUser = {
        nome: 'Novo Usuario via PUT',
        email: `novoput.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'false'
      };
      
      cy.apiPut('/usuarios/idInexistente999', newUser).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      });
    });

  });

  describe('DELETE /usuarios/:id', () => {
    
    let userIdForDelete;

    beforeEach(() => {
      // Cria um novo usuário para cada teste de delete
      const timestamp = Date.now();
      const newUser = {
        nome: 'Usuario Para Deletar',
        email: `deletar.${timestamp}@qa.com.br`,
        password: 'senha123',
        administrador: 'false'
      };
      
      cy.apiPost('/usuarios', newUser).then((response) => {
        userIdForDelete = response.body._id;
      });
    });

    it('Deve deletar um usuário com sucesso', () => {
      cy.apiDelete(`/usuarios/${userIdForDelete}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.equal('Registro excluído com sucesso');
      });
    });

    it('Deve retornar mensagem quando usuário não existe', () => {
      cy.apiDelete('/usuarios/idInexistente123').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.equal('Nenhum registro excluído');
      });
    });

  });

  describe('Testes com Fixtures', () => {
    
    it('Deve usar dados da fixture para criar usuário', () => {
      cy.fixture('test-data').then((data) => {
        const timestamp = Date.now();
        const user = {
          ...data.users[0],
          email: `fixture.${timestamp}@qa.com.br`
        };
        
        cy.apiPost('/usuarios', user).then((response) => {
          expect(response.status).to.eq(201);
          expect(response.body.message).to.equal('Cadastro realizado com sucesso');
        });
      });
    });

  });

  describe('Testes de Performance', () => {
    
    it('Deve retornar usuários em tempo adequado', () => {
      cy.apiGet('/usuarios').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(3000);
      });
    });

  });

});
