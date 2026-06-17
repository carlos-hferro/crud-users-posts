# CRUD de Usuários e Posts

Projeto desenvolvido utilizando NestJS, Prisma ORM e SQLite para implementação de um CRUD completo de usuários e posts com relacionamento entre as entidades.

## Funcionalidades

### Usuários

* Criar usuário
* Listar usuários
* Buscar usuário por ID
* Atualizar usuário
* Remover usuário

### Posts

* Criar post
* Listar posts
* Buscar post por ID
* Atualizar post
* Remover post

## Regras de Negócio

* Cada post deve estar associado a um usuário existente.
* O e-mail do usuário deve ser único.
* Os campos obrigatórios são validados utilizando class-validator.
* Ao consultar posts, os dados básicos do autor são retornados junto com a resposta.

## Tecnologias Utilizadas

* NestJS
* TypeScript
* Prisma ORM
* SQLite
* Class Validator

## Instalação

```bash
npm install
```

## Executar Projeto

```bash
npm run start
```

Modo desenvolvimento:

```bash
npm run start:dev
```

## Endpoints

### Usuários

* POST /users
* GET /users
* GET /users/:id
* PATCH /users/:id
* DELETE /users/:id

### Posts

* POST /posts
* GET /posts
* GET /posts/:id
* PATCH /posts/:id
* DELETE /posts/:id
