import mongoose from "mongoose";

const departamentoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  presupuesto: {
    type: Number,
    required: true
  }
});

const DepartamentoModel = mongoose.model("Departamento", departamentoSchema);

export default DepartamentoModel;

