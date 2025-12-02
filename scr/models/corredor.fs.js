import fs from "fs";

class CorredorFs {
  constructor() {
    this.filePath = "./corredores.json";
    this.initializeFile();
  }

  initializeFile = async () => {
    try {
      await fs.promises.access(this.filePath);
    } catch {
      await fs.promises.writeFile(this.filePath, JSON.stringify([], null, 2));
    }
  };

  distanciaGPS = (lat1, lon1, lat2, lon2) => {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const lat1Rad = (lat1 * Math.PI) / 180;
    const lat2Rad = (lat2 * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  checkProximity = (nuevoCorredor, corredores) => {
    const proximos = [];

    if (corredores.length === 0) return proximos;

    for (const corredor of corredores) {
      if (corredor.id === nuevoCorredor.id) continue;

      const distancia = this.distanciaGPS(
        nuevoCorredor.latitud,
        nuevoCorredor.longitud,
        corredor.latitud,
        corredor.longitud
      );

      if (distancia < 50) {
        proximos.push(corredor.id);
      }
    }

    return proximos;
  };

  getCorredores = async () => {
    const data = await fs.promises.readFile(this.filePath, "utf-8");
    return JSON.parse(data);
  };

  saveCorredor = async (corredor) => {
    const { id, latitud, longitud } = corredor;

    const corredores = await this.getCorredores();

    const index = corredores.findIndex((c) => c.id === id);

    const proximos = this.checkProximity({ id, latitud, longitud }, corredores);

    if (index !== -1) {
      corredores[index] = { id, latitud, longitud };
    } else {
      corredores.push({ id, latitud, longitud })
    }

    await fs.promises.writeFile(
      this.filePath,
      JSON.stringify(corredores, null, 2)
    );

    return {
      corredor: { id, latitud, longitud },
      proximos,
    };
  };
}

export default CorredorFs;