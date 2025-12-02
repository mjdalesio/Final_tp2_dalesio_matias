const validarId = (req, res, next) => {
  const { id } = req.body;
  const regex = /^[A-Z]{3}\d{3}$/;

  if (!id || !regex.test(id)) {
    return res.status(400).json({
      error:
        'El id debe ser alfanumérico de 6 caracteres (3 letras + 3 números), por ejemplo "COR123".',
    });
  }

  next();
};

const validarCoordenadas = (req, res, next) => {
  let { latitud, longitud } = req.body;

  const lat = Number(latitud);
  const lon = Number(longitud);

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < -90 ||
    lat > 90 ||
    lon < -180 ||
    lon > 180
  ) {
    return res.status(400).json({
      error:
        "latitud y longitud deben ser números válidos (lat [-90,90], lon [-180,180]).",
    });
  }

  req.body.latitud = lat;
  req.body.longitud = lon;

  next();
};

export default {
  validarId,
  validarCoordenadas,
};