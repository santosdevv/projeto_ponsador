import jwt from "jsonwebtoken";

const senhaToken = "SENHASUPERSEGURA";

export async function createUserToken(usuario, request, response) {
  const token = jwt.sign(
    {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    },
    senhaToken,
    { expiresIn: "12h" }
  );

  response.status(200).json({
    success: true,
    statusCode: 200,
    message: "Você está autenticado",
    token,
    usuarioId: usuario.id,
  });
}
