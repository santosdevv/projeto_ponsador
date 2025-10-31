import bcrypt from "bcrypt";
import { usuarioModel } from "./usuarioModel.js";
import { createUserToken } from "../../shared/functions/createUserToken.js";

export async function criarUsuario(request, response, next) {
  const { nome, email, senha, verificaSenha } = request.body;

  try {
    if (!nome) {
      const err = new Error("Campo nome é obrigatório");
      err.statusCode = 400;
      throw err;
    }
    if (!email) {
      const err = new Error("Campo email é obrigatório");
      err.statusCode = 400;
      throw err;
    }
    if (!senha) {
      const err = new Error("Campo senha é obrigatório");
      err.statusCode = 400;
      throw err;
    }
    if (!verificaSenha) {
      const err = new Error("Campo verificaSenha é obrigatório");
      err.statusCode = 400;
      throw err;
    }

    //verificar senhas
    if (senha !== verificaSenha) {
      const err = new Error("Campo senha e verificaSenha devem ser iguais");
      err.statusCode = 422;
      throw err;
    }
    //Criptografia da SENHA
    const salt = bcrypt.genSaltSync(12);
    const passwordHash = bcrypt.hashSync(senha, salt);

    const novoUsuario = await usuarioModel.create({nome, email, senha: passwordHash})
    
    await createUserToken(novoUsuario, request, response)

  } catch (error) {
    next(error)
  }
}
