import EmpleadoRepository from "../../domain/repositories/EmpleadoRepository.js";

export default class InMemoryEmpleadoRepository extends EmpleadoRepository {
  constructor() {
    super();
    this.empleados = [];
  }

  async save(empleado) {
    this.empleados.push(empleado);
    return empleado;
  }

  async findAll() {
    return this.empleados;
  }
}


