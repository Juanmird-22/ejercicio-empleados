import MongoEmpleadoRepository from "../repositories/MongoEmpleadoRepository.js";
import MongoDepartamentoRepository from "../repositories/MongoDepartamentoRepository.js";

import CreateEmpleado from "../../application/usecases/CreateEmpleado.js";
import GetAllEmpleados from "../../application/usecases/GetAllEmpleados.js";

import CreateDepartamento from "../../application/usecases/CreateDepartamento.js";
import GetAllDepartamentos from "../../application/usecases/GetAllDepartamentos.js";

import EmpleadoController from "../controllers/EmpleadoController.js";
import DepartamentoController from "../controllers/DepartamentoController.js";

// Empleado
const empleadoRepository = new MongoEmpleadoRepository();
const createEmpleado = new CreateEmpleado(empleadoRepository);
const getAllEmpleados = new GetAllEmpleados(empleadoRepository);

const empleadoController = new EmpleadoController({
  createEmpleado,
  getAllEmpleados
});

// Departamento
const departamentoRepository = new MongoDepartamentoRepository();
const createDepartamento = new CreateDepartamento(departamentoRepository);
const getAllDepartamentos = new GetAllDepartamentos(departamentoRepository);

const departamentoController = new DepartamentoController({
  createDepartamento,
  getAllDepartamentos
});

export { empleadoController, departamentoController };



