import { usuarioModel } from "../usuario/usuarioModel.js";
import { createUserToken } from "../../shared/functions/createUserToken.js";
import bcrypt from "bcrypt";

export async function login(request, response, next) {
  const { email, senha } = request.body;

  try {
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

    const usuarioEncontrado = await usuarioModel.findOne({
      where: { email },
    });
    if (!usuarioEncontrado) {
      const err = new Error("Credenciais inválidas");
      err.statusCode = 404;
      throw err;
    }

    const comparaSenha = bcrypt.compareSync(senha, usuarioEncontrado.senha);
    if (!comparaSenha) {
      const err = new Error("Credenciais inválidas");
      err.statusCode = 404;
      throw err;
    }

    await createUserToken(usuarioEncontrado, request, response)
  } catch (error) {
    next(error);
  }
}
