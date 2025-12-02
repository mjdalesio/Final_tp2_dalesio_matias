import CorredorModelMem from "../corredor.model.js";
import CorredorFs from "../corredor.fs.js";

class CorredorFactory {
  static create(type) {
    switch (type) {
      case "MEM":
        console.log("Persistiendo corredores en memoria del servidor.");
        return new CorredorModelMem();
      case "FS":
        console.log("Persistiendo corredores en File System.");
        return new CorredorFs();
      default:
        console.log("Persistiendo en la memoria default.");
        return new CorredorModelMem();
    }
  }
}

export default CorredorFactory;