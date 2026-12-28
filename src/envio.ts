const LIMITE_TARIFA_ESTANDAR = 50;
const LIMITE_ENVIO_GRATIS = 100;

const COSTO_ENVIO_ESTANDAR = 5;
const COSTO_ENVIO_REDUCIDO = 3;
const COSTO_ENVIO_GRATIS = 0;

/**
 * Calcula el costo de envío según el monto de la compra.
 */
export function calcularEnvio(montoCompra: number): number {
  if (montoCompra < 0) {
    throw new Error("El monto de la compra no puede ser negativo");
  }

  if (montoCompra < LIMITE_TARIFA_ESTANDAR) {
    return COSTO_ENVIO_ESTANDAR;
  }

  if (montoCompra <= LIMITE_ENVIO_GRATIS) {
    return COSTO_ENVIO_REDUCIDO;
  }

  return COSTO_ENVIO_GRATIS;
}
