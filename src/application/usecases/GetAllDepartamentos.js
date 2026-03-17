export default class GetAllDepartamentos {
  constructor(departamentoRepository) {
    this.departamentoRepository = departamentoRepository;
  }

  async execute() {
    return await this.departamentoRepository.findAll();
  }
}
