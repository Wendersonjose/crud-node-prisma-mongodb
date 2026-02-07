import express from 'express';
import cors from 'cors';
import { PrismaClient } from './generated/prisma/index.js'

/**
 * Instância do Prisma Client para interagir com o banco de dados.
 */
const prisma = new PrismaClient();

const app = express();

// Middleware para permitir que a aplicação interprete JSON no corpo das requisições
app.use(express.json());
app.use(cors());

/**
 * Cria um novo usuário.
 * 
 * @route POST /usuarios
 * @param {object} req.body - O corpo da requisição contendo os dados do usuário.
 * @param {string} req.body.email - O email do usuário.
 * @param {string} req.body.name - O nome do usuário.
 * @param {number} req.body.age - A idade do usuário.
 * @returns {object} 201 - O objeto do usuário criado.
 */
app.post("/usuarios", async (req, res) => {
  try {
    const { email, name, age } = req.body;

    // validação básica
    if (!email || !name || age === undefined) {
      return res.status(400).json({
        error: "Campos obrigatórios: email, name, age",
        received: req.body,
      });
    

    }

    const user = await prisma.user.create({
      data: {
        email: String(email),
        name: String(name),
        age: Number(age), // ✅ converte para Int
      },
    });

    return res.status(201).json(user);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Erro ao cadastrar usuário",
      details: error.message,
    });
  }
});
/**
 * Lista todos os usuários.
 * 
 * @route GET /usuarios
 * @returns {Array<object>} 200 - Uma lista de usuários.
 */
app.get('/usuarios', async (req, res) => {

   const users = await  prisma.user.findMany();

    res.status(200).json(users);
    }) ;

/**
 * Atualiza um usuário existente.
 * 
 * @route PUT /usuarios/:id
 * @param {string} req.params.id - O ID do usuário a ser atualizado.
 * @param {object} req.body - O corpo da requisição com os novos dados.
 * @param {string} [req.body.email] - O novo email.
 * @param {string} [req.body.name] - O novo nome.
 * @param {number} [req.body.age] - A nova idade.
 * @returns {object} 200 - Os dados atualizados do usuário.
 */
    app.put('/usuarios/:id', async (req, res) => {

   await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,    
            age: req.body.age
        }
    })

    res.status(200).json(req.body);
});

/**
 * Remove um usuário.
 * 
 * @route DELETE /usuarios/:id
 * @param {string} req.params.id - O ID do usuário a ser removido.
 * @returns {object} 200 - Mensagem de sucesso.
 */
    app.delete('/usuarios/:id', async (req, res) => {

   await prisma.user.delete({   
        where: {
            id: req.params.id
        }
    })

    res.status(200).json({ message: 'User deleted successfully' });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})