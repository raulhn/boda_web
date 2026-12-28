export class ErrorHttp extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

export function texto(valor, campo, { max = 100, obligatorio = true } = {}) {
  if (valor !== undefined && valor !== null && typeof valor !== 'string') {
    throw new ErrorHttp(400, `${campo} no es válido`);
  }
  const limpio = valor?.trim() ?? '';
  if (!limpio) {
    if (obligatorio) throw new ErrorHttp(400, `${campo} es obligatorio`);
    return null;
  }
  if (limpio.length > max) throw new ErrorHttp(400, `${campo} admite un máximo de ${max} caracteres`);
  return limpio;
}

export function email(valor) {
  const limpio = texto(valor, 'El email', { max: 255 }).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio)) throw new ErrorHttp(400, 'El email no es válido');
  return limpio;
}

export function telefono(valor) {
  const limpio = texto(valor, 'El teléfono', { max: 30, obligatorio: false });
  if (limpio && !/^\+?[\d\s().-]{6,}$/.test(limpio)) throw new ErrorHttp(400, 'El teléfono no es válido');
  return limpio;
}

export function privacidad(valor) {
  if (valor !== true) throw new ErrorHttp(400, 'Debes aceptar el aviso de privacidad');
}

export function identificador(valor) {
  const id = Number(valor);
  if (!Number.isInteger(id) || id < 1) throw new ErrorHttp(400, 'Identificador no válido');
  return id;
}
