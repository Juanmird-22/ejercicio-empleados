import Departamento from "../../domain/entities/Departamento.js";

export default class CreateDepartamento {
  constructor(departamentoRepository) {
    this.departamentoRepository = departamentoRepository;
  }

  async execute({ nombre, presupuesto }) {
    const departamento = new Departamento({ nombre, presupuesto });
    return await this.departamentoRepository.save(departamento);
  }
}
