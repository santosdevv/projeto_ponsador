import { usuarioModel } from "../../features/usuario/usuarioModel.js";
import { pensamentoModel } from "../../features/pensamento/pensamentoModel.js";

//1:N
pensamentoModel.belongsTo(usuarioModel, {foreignKey: 'usuarioId'})
usuarioModel.hasMany(pensamentoModel, {foreignKey: 'usuarioId'})

export {usuarioModel, pensamentoModel}