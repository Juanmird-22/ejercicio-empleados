import EmpleadoRepository from "../../domain/repositories/EmpleadoRepository.js";
import EmpleadoModel from "../database/models/EmpleadoModel.js";

export default class MongoEmpleadoRepository extends EmpleadoRepository {
  async save(empleado) {
    const nuevoEmpleado = await EmpleadoModel.create({
      nombre: empleado.nombre,
      salario: empleado.salario
    });

    return {
      id: nuevoEmpleado._id,
      nombre: nuevoEmpleado.nombre,
      salario: nuevoEmpleado.salario
    };
  }

  async findAll() {
    const empleados = await EmpleadoModel.find();

    return empleados.map((empleado) => ({
      id: empleado._id,
      nombre: empleado.nombre,
      salario: empleado.salario
    }));
  }
}