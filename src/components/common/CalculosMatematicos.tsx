// Función para personalizar campos enteros

export function formatearNumeroDecimal(num: any) {
  // Si es entero, devuelve sin decimales
  if (Number.isInteger(num)) {
    return num.toString();
  }

  // Si tiene decimales, trunca a 5 sin redondear
  const factor = Math.pow(10, 5); // 100000
  const truncado = Math.trunc(num * factor) / factor;  

  return truncado;
}

