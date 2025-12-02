import CorredorFactory from "../models/DAO/Dao.factory.js";

class Service {
  constructor() {
   
    const persistence = process.env.PERSISTENCE || "MEM";
    this.model = CorredorFactory.create(persistence);
  }

  getCorredores = async () => {
    return await this.model.getCorredores();
  };

  postCorredor = async (corredorData) => {
    return await this.model.saveCorredor(corredorData);
  };
}

export default Service;