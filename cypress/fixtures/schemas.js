/**
 * Schemas JSON para validação de responses da API ServeRest
 */

const userSchema = {
  type: 'object',
  required: ['nome', 'email', 'password', 'administrador', '_id'],
  properties: {
    nome: { type: 'string' },
    email: { type: 'string' },
    password: { type: 'string' },
    administrador: { type: 'string', enum: ['true', 'false'] },
    _id: { type: 'string' }
  }
};

const userCreateSchema = {
  type: 'object',
  required: ['nome', 'email', 'password', 'administrador'],
  properties: {
    nome: { type: 'string' },
    email: { type: 'string' },
    password: { type: 'string' },
    administrador: { type: 'string', enum: ['true', 'false'] }
  }
};

const postSchema = {
  type: 'object',
  required: ['userId', 'id', 'title', 'body'],
  properties: {
    userId: { type: 'number' },
    id: { type: 'number' },
    title: { type: 'string' },
    body: { type: 'string' }
  }
};

const commentSchema = {
  type: 'object',
  required: ['postId', 'id', 'name', 'email', 'body'],
  properties: {
    postId: { type: 'number' },
    id: { type: 'number' },
    name: { type: 'string' },
    email: { type: 'string', format: 'email' },
    body: { type: 'string' }
  }
};

const usersArraySchema = {
  type: 'array',
  items: userSchema
};

const postsArraySchema = {
  type: 'array',
  items: postSchema
};

const cadastroSuccessSchema = {
  type: 'object',
  required: ['message', '_id'],
  properties: {
    message: { type: 'string' },
    _id: { type: 'string' }
  }
};

const loginSuccessSchema = {
  type: 'object',
  required: ['message', 'authorization'],
  properties: {
    message: { type: 'string' },
    authorization: { type: 'string' }
  }
};

const getUsersResponseSchema = {
  type: 'object',
  required: ['quantidade', 'usuarios'],
  properties: {
    quantidade: { type: 'number' },
    usuarios: usersArraySchema
  }
};

module.exports = {
  userSchema,
  userCreateSchema,
  postSchema,
  commentSchema,
  usersArraySchema,
  postsArraySchema,
  cadastroSuccessSchema,
  loginSuccessSchema,
  getUsersResponseSchema
};
