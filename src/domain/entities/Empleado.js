export default class Empleado {
  constructor({ nombre, salario }) {
    this.nombre = nombre;
    this.salario = Number(salario);
  }
}
