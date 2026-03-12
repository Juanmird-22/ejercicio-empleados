export default class GetAllEmpleados {
  constructor(empleadoRepository) {
    this.empleadoRepository = empleadoRepository;
  }

  async execute() {
    return await this.empleadoRepository.findAll();
  }
}
