import { getToken } from "../../shared/functions/getToken.js";
import { getUserByToken } from "../../shared/functions/getUserByToken.js";
import { pensamentoModel } from "./pensamentoModel.js";

export async function listarPensamentos(request, response, next) {
  const page = request.query.page || 1;
  const pageSize = request.query.pageSize || 20;
  const order = request.query.order || "DESC";
  const offset = (page - 1) * pageSize;

  try {
    //{count: 4, row: []}
    const { count, rows: pensamentos } = await pensamentoModel.findAndCountAll({
      attributes: ["id", "pensamento"],
      order: [["created_at", order]],
      limit: pageSize,
      offset: offset,
      include: {
        association: "usuario",
        attributes: ["nome"],
      },
    });

    console.log(count, pensamentos)

    //Formatar o response
    const totalPages = Math.ceil(count / page);
    const hasNextPage = page < totalPages;
    const hasPreviusPage = page > 1;

    response.status(200).json({
      success: true,
      pagination: {
        currentPage: page,
        pageSize: pageSize,
        totalItens: count,
        totalPages: totalPages,
        hasNextPage: hasNextPage,
        hasPreviusPage: hasPreviusPage,
      },
      data: pensamentos,
    });
  } catch (error) {
    next(error);
  }
}

export async function criarPensamento(request, response, next) {
  const { pensamento } = request.body;

  try {
    if (!pensamento) {
      const err = new Error("campo pensamento é obrigatório");
      err.statusCode = 400;
      throw err;
    }

    const token = await getToken(request);
    const usuario = await getUserByToken(token);
    console.log(usuario);

    const objPensamento = {
      pensamento: pensamento,
      usuarioId: usuario.id,
    };

    const novoPensamento = await pensamentoModel.create(objPensamento);
    response.status(201).json({
      success: true,
      statusCode: 201,
      novoPensamento,
    });
  } catch (error) {
    next(error);
  }
}
