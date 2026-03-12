import InMemoryEmpleadoRepository from "../repositories/InMemoryEmpleadoRepository.js";
import CreateEmpleado from "../../application/usecases/CreateEmpleado.js";
import GetAllEmpleados from "../../application/usecases/GetAllEmpleados.js";
import EmpleadoController from "../controllers/EmpleadoController.js";
import MongoEmpleadoRepository from "../repositories/MongoEmpleadoRepository.js";

// 1. Repositorio
const repository = new MongoEmpleadoRepository();

// 2. Casos de uso
const createEmpleado = new CreateEmpleado(repository);
const getAllEmpleados = new GetAllEmpleados(repository);

// 3. Controller
const empleadoController = new EmpleadoController({
  createEmpleado,
  getAllEmpleados,
});

export { empleadoController };

