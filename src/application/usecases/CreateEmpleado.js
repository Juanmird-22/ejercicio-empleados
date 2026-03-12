import Empleado from "../../domain/entities/Empleado.js";

export default class CreateEmpleado {
  constructor(empleadoRepository) {
    this.empleadoRepository = empleadoRepository;
  }

  async execute({ nombre, salario }) {
    const empleado = new Empleado({ nombre, salario });
    return await this.empleadoRepository.save(empleado);
  }
}

