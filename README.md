# 🚀 API de Cadastro de Usuários (CRUD)

![Badge em Desenvolvimento](https://img.shields.io/badge/Status-Em_Desenvolvimento-green)
![NodeJS](https://img.shields.io/badge/Node.js-18.x-339933?style=flat&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat&logo=express)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat&logo=prisma)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb)

> Uma API robusta e escalável desenvolvida para gerenciar o cadastro de usuários, utilizando as melhores práticas do ecossistema JavaScript.

![Preview do Projeto](.github/assets/preview.png)

---

## 💻 Sobre o Projeto

Este projeto é uma **API RESTful** desenvolvida como parte de um portfólio técnico fullstack. O objetivo principal é demonstrar a construção de um backend sólido utilizando **Node.js**, **Express**, **Prisma ORM** e **MongoDB**.

A aplicação permite realizar operações completas de **CRUD** (Create, Read, Update, Delete) de usuários, servindo como base de dados para aplicações frontend modernas.

### 🔗 Integração Fullstack

Este backend foi projetado para trabalhar em conjunto com o frontend:

👉 **Acesse o Frontend:** [Repositório React + Vite Frontend](https://github.com/Wendersonjose/crud-react-vite-frontend.git)

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído com as seguintes tecnologias:

- **[Node.js](https://nodejs.org/)**: Ambiente de execução JavaScript server-side.
- **[Express](https://expressjs.com/)**: Framework web rápido e minimalista.
- **[Prisma ORM](https://www.prisma.io/)**: ORM moderno para facilitar a interação com o banco de dados.
- **[MongoDB](https://www.mongodb.com/)**: Banco de dados NoSQL performático e flexível.
- **JavaScript (ES Modules)**: Utilização de sintaxe moderna do JavaScript.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

*   [Node.js](https://nodejs.org/en/) (v18 ou superior)
*   [Git](https://git-scm.com/)
*   Uma instância do MongoDB (Local ou Atlas)

---

## 🚀 Instalação e Execução

Siga o passo a passo abaixo para rodar a aplicação localmente:

### 1. Clone o repositório

```bash
git clone https://github.com/Wendersonjose/crud-node-prisma-mongodb.git
cd crud-node-prisma-mongodb
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configuração do Banco de Dados

Crie um arquivo `.env` na raiz do projeto e configure a string de conexão do MongoDB:

```env
DATABASE_URL="mongodb+srv://USUARIO:SENHA@cluster.mongodb.net/NOME_DO_BANCO?retryWrites=true&w=majority"
```

### 4. Configure o Prisma

Gere os artefatos do Prisma Client:

```bash
npx prisma generate
```

### 5. Execute a API

Para iniciar o servidor em modo de desenvolvimento (com auto-reload):

```bash
node --watch server.js
```

Ou para produção:

```bash
node server.js
```

A API estará rodando em: `http://localhost:3000`

---

## 📚 Documentação da API

### Endpoints Disponíveis

| Método | Rota | Descrição |
|---|---|---|
| **POST** | `/usuarios` | Cria um novo usuário |
| **GET** | `/usuarios` | Lista todos os usuários |
| **PUT** | `/usuarios/:id` | Atualiza um usuário existente |
| **DELETE** | `/usuarios/:id` | Remove um usuário |

#### 📝 Detalhes das Requisições

**1. Criar Usuário**
*   **POST** `/usuarios`
*   **Body:**
    ```json
    {
      "email": "dev@exemplo.com",
      "name": "Wenderson Dev",
      "age": 28
    }
    ```

**2. Listar Usuários**
*   **GET** `/usuarios`
*   **Response:** Array de objetos JSON contendo os usuários.

**3. Atualizar Usuário**
*   **PUT** `/usuarios/:id`
*   **Body:** (Envie apenas os campos que deseja alterar)
    ```json
    {
      "name": "Wenderson Silva",
      "age": 29
    }
    ```

**4. Deletar Usuário**
*   **DELETE** `/usuarios/:id`

---

## 🦸 Autor

<a href="https://www.linkedin.com/in/wenderson-jose">
 <img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/108396531?v=4" width="100px;" alt=""/>
 <br />
 <sub><b>Wenderson José da Silva</b></sub>
</a> <a href="https://www.linkedin.com/in/wenderson-jose" title="LinkedIn">🚀</a>

Feito com ❤️ por Wenderson José 👋🏽 Entre em contato!

[![LinkedIn Badge](https://img.shields.io/badge/-Wenderson_José-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/wenderson-jose)](https://www.linkedin.com/in/wenderson-jose)

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas!

1.  Faça um **fork** do projeto.
2.  Crie uma nova branch com as suas alterações: `git checkout -b my-feature`
3.  Salve as alterações e crie uma mensagem de commit contando o que você fez: `git commit -m "feature: My new feature"`
4.  Envie as suas alterações: `git push origin my-feature`
5.  Abra um **Pull Request**.

---

## 📝 Licença

Este projeto está sob a licença [MIT](./LICENSE).
