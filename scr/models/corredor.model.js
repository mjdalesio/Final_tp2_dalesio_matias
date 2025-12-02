class CorredorModelMem {
  constructor() {
    this.corredores = []; 
  }


  distanciaGPS = (lat1, lon1, lat2, lon2) => {
    const R = 6371000; // radio terrestre en metros
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const lat1Rad = (lat1 * Math.PI) / 180;
    const lat2Rad = (lat2 * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distancia en metros

  };

  checkProximity = (nuevoCorredor) => {
    const proximos = [];

    if (this.corredores.length === 0) return proximos;

    for (const corredor of this.corredores) {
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
    return this.corredores;
  };

  saveCorredor = async (corredor) => {
    const { id, latitud, longitud } = corredor;

    const index = this.corredores.findIndex((c) => c.id === id);

    const proximos = this.checkProximity({ id, latitud, longitud });

    if (index !== -1) {
      this.corredores[index] = { id, latitud, longitud };
    } else {
      this.corredores.push({ id, latitud, longitud });
    }

    return {
      corredor: { id, latitud, longitud },
      proximos,
    };
  };
}

export default CorredorModelMem;