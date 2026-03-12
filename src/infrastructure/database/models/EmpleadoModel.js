import mongoose from "mongoose";

const empleadoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  salario: {
    type: Number,
    required: true
  }
});

const EmpleadoModel = mongoose.model("Empleado", empleadoSchema);

export default EmpleadoModel;
