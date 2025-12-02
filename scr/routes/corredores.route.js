import express from "express";
import Controller from "../controller/corredores.controller.js";
import validationMiddleware from "../middleware/validation.middleware.js";

class Routes {
  constructor() {
    this.router = express.Router();
    this.controller = new Controller();
  }

  start() {
    
    this.router.get("/corredores", this.controller.getCorredores);

    
    this.router.post(
      "/corredores",
      validationMiddleware.validarId,
      validationMiddleware.validarCoordenadas,
      this.controller.postCorredor
    );

    return this.router;
  }
}

export default Routes;