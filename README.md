# API de Gerenciamento de Usuários

Esta é uma API RESTful simples desenvolvida em Node.js para gerenciar usuários. A aplicação utiliza o Express como framework web e o Prisma como ORM para interagir com um banco de dados MongoDB.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Plataforma de execução JavaScript.
- **Express**: Framework web rápido e minimalista para Node.js.
- **Prisma**: ORM (Object-Relational Mapping) moderno para Node.js e TypeScript.
- **MongoDB**: Banco de dados NoSQL orientado a documentos.

## 📋 Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- [MongoDB](https://www.mongodb.com/) (ou uma string de conexão para um cluster MongoDB Atlas)

## 🔧 Instalação e Configuração

1. **Clone o repositório**:

   ```bash
   git clone https://github.com/Wendersonjose/crud-node-prisma-mongodb.git
   cd crud-node-prisma-mongodb
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**:

   Certifique-se de ter um arquivo `.env` na raiz do projeto com a seguinte variável definida:

   ```env
   DATABASE_URL="sua_string_de_conexao_mongodb_aqui"
   ```

   Exemplo: Exemplo: `DATABASE_URL="mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority"`


4. **Gere o cliente do Prisma**:

   Como o esquema do Prisma foi definido, você precisa gerar os artefatos do cliente:

   ```bash
   npx prisma generate
   ```

## ▶️ Como Executar

Para iniciar o servidor:

```bash
node server.js
```

Ou, se estiver usando o Node.js v18.11+ e quiser reiniciar automaticamente ao salvar alterações:

```bash
node --watch server.js
```

O servidor iniciará na porta **3000**. Você verá a mensagem: `Server is running on port 3000`.

## 📚 Documentação da API

### Usuários

A API oferece operações CRUD completas para a entidade Usuário.

#### Modelo de Dados (User)

| Campo   | Tipo   | Descrição                          |
| :------ | :----- | :--------------------------------- |
| `id`    | String | Identificador único (gerado auto.) |
| `email` | String | Endereço de e-mail (único)         |
| `name`  | String | Nome do usuário                    |
| `age`   | Int    | Idade do usuário                   |

---

### Endpoints

#### 1. Criar Usuário

Cria um novo usuário no banco de dados.

- **URL:** `/usuarios`
- **Método:** `POST`
- **Corpo da Requisição (JSON):**

  ```json
  {
    "email": "joao@exemplo.com",
    "name": "João Silva",
    "age": 30
  }
  ```

- **Resposta de Sucesso (201 Created):** Retorna os dados enviados.

#### 2. Listar Usuários

Retorna uma lista de todos os usuários cadastrados.

- **URL:** `/usuarios`
- **Método:** `GET`
- **Resposta de Sucesso (200 OK):**

  ```json
  [
    {
      "id": "64c9f...",
      "email": "joao@exemplo.com",
      "name": "João Silva",
      "age": 30
    },
    ...
  ]
  ```

#### 3. Atualizar Usuário

Atualiza os dados de um usuário existente pelo seu ID.

- **URL:** `/usuarios/:id`
- **Método:** `PUT`
- **Parâmetros de URL:** `id` (O ID do usuário)
- **Corpo da Requisição (JSON):**

  ```json
  {
    "email": "joao.novo@exemplo.com",
    "name": "João Silva Editado",
    "age": 31
  }
  ```

- **Resposta de Sucesso (200 OK):** Retorna os dados atualizados enviados.

#### 4. Deletar Usuário

Remove um usuário do banco de dados pelo seu ID.

- **URL:** `/usuarios/:id`
- **Método:** `DELETE`
- **Parâmetros de URL:** `id` (O ID do usuário)
- **Resposta de Sucesso (200 OK):**

  ```json
  {
    "message": "User deleted successfully"
  }
  ```

## 🛠️ Comandos Úteis do Prisma

- **`npx prisma studio`**: Abre uma interface GUI no navegador para visualizar e editar os dados do banco.
- **`npx prisma db push`**: Sincroniza o esquema do Prisma com o banco de dados (útil para prototipagem rápida com MongoDB).

## 🤝 Como Contribuir

1. **Faça um Fork** do projeto.
2. **Crie uma Branch** para sua feature (`git checkout -b feature/MinhaFeature`).
3. **Commit** suas mudanças (`git commit -m 'Adiciona funcionalidade X'`).
4. **Push** para a Branch (`git push origin feature/MinhaFeature`).
5. **Abra um Pull Request**.
