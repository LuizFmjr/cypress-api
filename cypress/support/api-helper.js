/**
 * Helper para validações comuns em testes de API
 */

class ApiHelper {
  /**
   * Valida se a resposta é um array
   */
  static validateIsArray(response) {
    expect(response.body).to.be.an('array');
  }

  /**
   * Valida se a resposta é um objeto
   */
  static validateIsObject(response) {
    expect(response.body).to.be.an('object');
  }

  /**
   * Valida se o array não está vazio
   */
  static validateArrayNotEmpty(response) {
    expect(response.body).to.have.length.greaterThan(0);
  }

  /**
   * Valida campos obrigatórios no response
   */
  static validateRequiredFields(response, fields) {
    fields.forEach(field => {
      expect(response.body).to.have.property(field);
    });
  }

  /**
   * Valida tipo de dados dos campos
   */
  static validateFieldType(response, field, type) {
    expect(response.body[field]).to.be.a(type);
  }

  /**
   * Valida que um campo não está vazio
   */
  static validateFieldNotEmpty(response, field) {
    expect(response.body[field]).to.not.be.empty;
  }

  /**
   * Valida valor específico de um campo
   */
  static validateFieldValue(response, field, expectedValue) {
    expect(response.body[field]).to.equal(expectedValue);
  }

  /**
   * Valida que o response contém uma mensagem de erro
   */
  static validateErrorMessage(response, errorMessage) {
    expect(response.body).to.have.property('error');
    if (errorMessage) {
      expect(response.body.error).to.include(errorMessage);
    }
  }

  /**
   * Valida Content-Type do header
   */
  static validateContentType(response, contentType) {
    expect(response.headers['content-type']).to.include(contentType);
  }

  /**
   * Valida que todos os itens do array possuem determinado campo
   */
  static validateArrayItemsHaveField(response, field) {
    expect(response.body).to.be.an('array');
    response.body.forEach(item => {
      expect(item).to.have.property(field);
    });
  }

  /**
   * Valida range de valores numéricos
   */
  static validateNumberInRange(value, min, max) {
    expect(value).to.be.at.least(min);
    expect(value).to.be.at.most(max);
  }

  /**
   * Valida formato de data
   */
  static validateDateFormat(dateString, format = 'YYYY-MM-DD') {
    const moment = require('moment');
    const isValid = moment(dateString, format, true).isValid();
    expect(isValid, `Date ${dateString} should match format ${format}`).to.be.true;
  }

  /**
   * Valida formato de email
   */
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(email).to.match(emailRegex);
  }

  /**
   * Valida URL
   */
  static validateUrl(url) {
    const urlRegex = /^https?:\/\/.+/;
    expect(url).to.match(urlRegex);
  }

  /**
   * Gera dados fake usando faker
   */
  static generateFakeData() {
    const { faker } = require('@faker-js/faker');
    return {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      country: faker.location.country(),
      company: faker.company.name(),
      text: faker.lorem.paragraph()
    };
  }

  /**
   * Extrai IDs de um array de objetos
   */
  static extractIds(array) {
    return array.map(item => item.id);
  }

  /**
   * Ordena array por campo
   */
  static sortByField(array, field, order = 'asc') {
    return array.sort((a, b) => {
      if (order === 'asc') {
        return a[field] > b[field] ? 1 : -1;
      } else {
        return a[field] < b[field] ? 1 : -1;
      }
    });
  }

  /**
   * Filtra array por campo e valor
   */
  static filterByField(array, field, value) {
    return array.filter(item => item[field] === value);
  }

  /**
   * Valida paginação
   */
  static validatePagination(response, expectedPage, expectedLimit) {
    expect(response.body).to.have.property('page');
    expect(response.body).to.have.property('limit');
    expect(response.body.page).to.equal(expectedPage);
    expect(response.body.limit).to.equal(expectedLimit);
  }
}

module.exports = ApiHelper;
