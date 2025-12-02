import Service from "../services/corredores.service.js";

class Controller {
  constructor() {
    this.service = new Service();
  }

  getCorredores = async (req, res) => {
    try {
      const corredores = await this.service.getCorredores();
      return res.status(200).json({
        status: "success",
        message: "Listado de corredores.",
        data: corredores,
      });
    } catch (error) {
      return res.status(500).json({
        status: "error",
        error: error.message || "Error interno del servidor.",
      });
    }
  };

  postCorredor = async (req, res) => {
    try {
      const corredorData = req.body;

      const { corredor, proximos } = await this.service.postCorredor(
        corredorData
      );

      return res.status(201).json({
        status: "success",
        message: "Corredor almacenado/actualizado correctamente.",
        data: corredor,
        alertaProximidad: proximos, 
      });
    } catch (error) {
      return res.status(500).json({
        status: "error",
        error: error.message || "Error interno del servidor.",
      });
    }
  };
}

export default Controller;