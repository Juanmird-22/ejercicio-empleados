export default class DepartamentoController {
  constructor({ createDepartamento, getAllDepartamentos }) {
    this.createDepartamento = createDepartamento;
    this.getAllDepartamentos = getAllDepartamentos;
  }

  async create(req, res) {
    try {
      const departamento = await this.createDepartamento.execute(req.body);
      res.status(201).json(departamento);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const departamentos = await this.getAllDepartamentos.execute();
      res.status(200).json(departamentos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
