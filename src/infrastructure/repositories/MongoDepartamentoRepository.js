import DepartamentoRepository from "../../domain/repositories/DepartamentoRepository.js";
import DepartamentoModel from "../database/models/DepartamentoModel.js";

export default class MongoDepartamentoRepository extends DepartamentoRepository {
  async save(departamento) {
    const nuevoDepartamento = await DepartamentoModel.create({
      nombre: departamento.nombre,
      presupuesto: departamento.presupuesto
    });

    return {
      id: nuevoDepartamento._id,
      nombre: nuevoDepartamento.nombre,
      presupuesto: nuevoDepartamento.presupuesto
    };
  }

  async findAll() {
    const departamentos = await DepartamentoModel.find();

    return departamentos.map((departamento) => ({
      id: departamento._id,
      nombre: departamento.nombre,
      presupuesto: departamento.presupuesto
    }));
  }
}

