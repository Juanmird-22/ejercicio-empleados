export default class EmpleadoController {
  constructor({ createEmpleado, getAllEmpleados }) {
    this.createEmpleado = createEmpleado;
    this.getAllEmpleados = getAllEmpleados;
  }

  async create(req, res) {
    try {
      const empleado = await this.createEmpleado.execute(req.body);
      res.status(201).json(empleado);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    try {
      const empleados = await this.getAllEmpleados.execute();
      res.status(200).json(empleados);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

