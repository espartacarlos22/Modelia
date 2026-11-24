/**
 * Función para obtener precio actual de una criptomoneda de acuerdo al exchange seleccionado
 */
export async function PrecioCrypto(crypto: any, exchange: any) {
  const idCrypto = crypto.id; // Se obtiene id de la crypto
  exchange = exchange.value.trim(); // Se obtiene el nombre del exchange

  let urlEndpoint; // Url que guarda la url del endpoint de cada exchange

  // Función para obtener precio desde Binance
  async function obtenerPrecioDesdeBinance(urlEndpoint: string) {
    try {
      const response = await fetch(urlEndpoint);
      const data = await response.json();

      // Verifica que el campo 'price' exista
      if (!data.price) {
        throw new Error('No se encontró el precio en la respuesta de Binance');
        return null;
      }

      // Extrae y devuelve el precio como número
      return parseFloat(data.price);
    } catch (error) {
      console.error('Error al obtener precio desde Binance:', error);
      return null;
    }
  }

  // Función para obtener precio desde Coinbase
  async function obtenerPrecioDesdeCoinbase(urlEndpoint: string) {
    try {
      const response = await fetch(urlEndpoint);
      const data = await response.json();

      // Verifica que el campo de precio exista
      if (!data.data || !data.data.amount) {
        throw new Error('No se encontró el precio en la respuesta de Coinbase');
      }

      // Extrae y devuelve el precio como número
      return parseFloat(data.data.amount);
    } catch (error) {
      console.error('Error al obtener precio desde Coinbase:', error);
      return null;
    }
  }

  // Función para obtener precio desde OKX
  async function obtenerPrecioDesdeOkx(urlEndpoint: string) {
    try {
      const response = await fetch(urlEndpoint);
      const data = await response.json();

      if (data.code !== '0' || !data.data || data.data.length === 0) {
        throw new Error(`Error en respuesta de OKX: ${data.msg || 'No data'}`);
      }

      const precio = parseFloat(data.data[0].last); // 'last' = último precio
      return precio;
    } catch (error) {
      console.error('❌ Error al obtener precio de OKX:', error);
      return null;
    }
  }

  // Función para obtener precio desde Bybit
  async function obtenerPrecioDesdeBybit(urlEndpoint: string) {
    try {
      const response = await fetch(urlEndpoint);
      const data = await response.json();

      // Verifica que la respuesta sea válida y tenga el precio
      if (
        data.retCode !== 0 ||
        !data.result ||
        !data.result.list ||
        data.result.list.length === 0
      ) {
        throw new Error('Respuesta inválida de Bybit o símbolo no encontrado');
      }

      // Extrae el precio desde la lista
      const priceStr = data.result.list[0].lastPrice;
      const price = parseFloat(priceStr);

      return price;
    } catch (error) {
      console.error('❌ Error al obtener precio desde Bybit:', error);
      return null;
    }
  }

  // Se consulta a la api del respectivo exchange
  switch (exchange) {
    case 'Binance':
      // Llamada de api
      urlEndpoint = `https://api.binance.com/api/v3/ticker/price?symbol=${idCrypto}USDT`;
      return await obtenerPrecioDesdeBinance(urlEndpoint);

    case 'Coinbase':
      // Llamada de api
      urlEndpoint = `https://api.coinbase.com/v2/prices/${idCrypto}-USDT/spot`;
      return await obtenerPrecioDesdeCoinbase(urlEndpoint);

    case 'OKX': // Si la opción es exchange OKX
      // Llamada de api
      urlEndpoint = `https://www.okx.com/api/v5/market/ticker?instId=${idCrypto}-USDT`;
      return await obtenerPrecioDesdeOkx(urlEndpoint);

    case 'Bybit':
      // Llamada de api
      urlEndpoint = `https://api.bybit.com/v5/market/tickers?category=spot&symbol=${idCrypto}USDT`;
      return await obtenerPrecioDesdeBybit(urlEndpoint);

    default:
      // console.log(`Exchange no soportado: ${exchange}`);
      return null;
  }
}
