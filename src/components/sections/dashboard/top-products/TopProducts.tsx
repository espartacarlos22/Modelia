import { ReactElement, useEffect, useState } from 'react';
import { Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import { generarRoiGrupo1, generarRoiGrupo2 } from '@/components/common/GenerarRoiAleatorio';
import { PrecioCrypto } from '@/components/common/ConsultarPrecioCryptoExchange';
import Select from 'react-select';
import { EtiquetaChip } from './Components/EtiquetaChip';
import { ExchangeCompra } from './Components/ExchangeCompra';
import { ExchangeVenta } from './Components/ExchangeVenta';
import { IoIosRocket } from 'react-icons/io';
import { FaExchangeAlt } from 'react-icons/fa';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';

// Se importa imágenes de criptomonedas
import cosmos from '@/assets/images/cryptos/cosmos.png';
import arbitrum from '@/assets/images/cryptos/arbitrum.png';
import solana from '@/assets/images/cryptos/solana.png';
import chainlink from '@/assets/images/cryptos/chainlink.png';
import sonic from '@/assets/images/cryptos/sonic.png';
import avalanche from '@/assets/images/cryptos/avalanche.png';
import polkadot from '@/assets/images/cryptos/polkadot.png';
import dogecoin from '@/assets/images/cryptos/dogecoin.png';
import OpenExecute from './Components/Modalexecute';

// Se importa imágenes de exchanges
import binance from '@/assets/images/exchange/Binance.svg';
import coinbase from '@/assets/images/exchange/Coinbase.svg';
import OKX from '@/assets/images/exchange/OKX.png';
import Bybit from '@/assets/images/exchange/Bybit.svg';

const TopProducts = ({
  eventClickExecute,
  eventInputOperation,
  setInputOperation,
  setSelectCryptoOperacion,
  setSelectExchangeBuyOperacion,
  setSelectValueBuyOperacion,
  setSelectExchangeSellOperacion,
  setSelectValueSellOperacion,
}: any): ReactElement => {
  // Se define array de objetos con cryptos

  const arrayCryptos = [
    { value: 'Cosmos', label: 'Cosmos', image: cosmos, id: 'ATOM' },
    { value: 'Arbitrum', label: 'Arbitrum', image: arbitrum, id: 'ARB' },
    { value: 'Solana', label: 'Solana', image: solana, id: 'SOL' },
    { value: 'Chainlink', label: 'Chainlink', image: chainlink, id: 'LINK' },
    { value: 'Sonic', label: 'Sonic', image: sonic, id: 'S' },
    { value: 'Avalanche ', label: 'Avalanche ', image: avalanche, id: 'AVAX' },
    { value: 'Polkadot ', label: 'Polkadot ', image: polkadot, id: 'DOT' },
    { value: 'Dogecoin ', label: 'Dogecoin ', image: dogecoin, id: 'DOGE' },
  ];

  // Se define array de objetos con exchanges

  const arrayExchange = [
    { value: 'Binance', label: 'Binance', image: binance },
    { value: 'Coinbase', label: 'Coinbase', image: coinbase },
    { value: 'OKX ', label: 'OKX', image: OKX },
    { value: 'Bybit', label: 'Bybit', image: Bybit },
  ];

  const customStylesCryptos = {
    option: (provided: any, state: any) => ({
      ...provided,
      display: 'flex',
      alignItems: 'center',
      height: '50px', // Adjust height as needed
      padding: '0 10px',
      backgroundImage: `url(${state.data.image})`,
      backgroundSize:
        widthScreen < 560
          ? '7vw 7vw'
          : widthScreen < 738
            ? '4.5vw 4.5vw'
            : widthScreen < 900
              ? '2.6vw 2.6vw'
              : widthScreen < 1300
                ? '2.2vw 2.2vw'
                : widthScreen < 1700
                  ? '1.6vw 1.6vw'
                  : '1.25vw 1.25vw', // Adjust image size as needed
      backgroundRepeat: 'no-repeat',
      backgroundPosition: '5px center',
      paddingLeft:
        widthScreen < 345
          ? '15%'
          : widthScreen < 450
            ? '12%'
            : widthScreen < 560
              ? '12%'
              : widthScreen < 738
                ? '7.2%'
                : widthScreen < 900
                  ? '13%'
                  : widthScreen < 1100
                    ? '10%'
                    : widthScreen < 1300
                      ? '10%'
                      : widthScreen < 1600
                        ? '7.5%'
                        : widthScreen < 1800
                          ? '6.6%'
                          : widthScreen < 2001
                            ? '5.6%'
                            : '42.5px', // Adjust padding for text
      overflowY: 'auto',
    }),
    menuList: (provided: any) => ({
      ...provided,
      maxHeight: 'auto',
      overflowY: 'auto',
    }),
    menuPortal: (provided: any) => ({
      ...provided,
      fontSize: widthScreen < 738 ? 'calc(0.76rem + 0.76vw)' : 'calc(0.50rem + 0.50vw)',
    }),
    placeholder: (provided: any) => ({
      ...provided,
      fontSize:
        widthScreen < 331
          ? 'calc(0.50rem + 0.50vw)'
          : widthScreen < 738
            ? 'calc(0.68rem + 0.68vw)'
            : widthScreen < 1320
              ? 'calc(0.50rem + 0.50vw)'
              : widthScreen < 1600
                ? 'calc(0.51rem + 0.51vw)'
                : widthScreen < 1800
                  ? 'calc(0.50rem + 0.50vw)'
                  : 'calc(0.49rem + 0.49vw)',
    }),
  };

  const [selectCrypto, setSelectCrypto] = useState({}); // Se define estado para almacenar valor de crypto seleccionado
  const [selectExchangeBuy, setSelectExchangeBuy] = useState({}); // Se define estado para almacenar exchange de compra
  const [selectExchangeSell, setSelectExchangeSell] = useState({}); // Se define estado para almacenar exchange de venta
  const [selectValueBuy, setSelectValueBuy] = useState({}); // Se define estado para almacenar precio de compra
  const [selectValueSell, setSelectValueSell] = useState({}); // Se define estado para almacenar precio de venta
  const [valueRoi, setValueRoi] = useState('0'); // Se define estado para almacenar el porcentaje de roi

  // Función para validar la moneda seleccionada en el arbitraje

  const seleccionarMoneda = (event: any) => {

    const valueSelect = event.value; // Se obtiene valor actual del select
    const idCripto = event.id; // Se obtiene valor actual del id de la crypto
    const valueCrypto = { value: valueSelect, label: valueSelect, id: idCripto }; // Se crea objeto para enviar el select
    setSelectCrypto(valueCrypto); // Se envía valor de select a estado (cryto)
    setSelectCryptoOperacion(valueCrypto); // Se envía valor de select (crypto) a variable de estado para la tabla de operaciones

    // Se obtiene valor aleatorio de exchange compra

    const randomIndexBuy = Math.floor(Math.random() * arrayExchange.length); // Se obtiene indice de objeto aleatorio
    const exchangeRandomBuy = arrayExchange[randomIndexBuy]; // Se obtiene exchange aleatorio
    setSelectExchangeBuy(exchangeRandomBuy); // Se envía objeto de exchange aleatorio
    setSelectExchangeBuyOperacion(exchangeRandomBuy); // Se envía valor de exchange compra a variable de estado para la tabla de operaciones

    // Se obtiene valor aleatorio de exchange venta

    const filterExchange = arrayExchange.filter((value) => value !== exchangeRandomBuy); // Se elimina exchange elegido en compra
    const randomIndexSell = Math.floor(Math.random() * filterExchange.length); // Se obtiene indice de objeto aleatorio
    const exchangeRandomSell = filterExchange[randomIndexSell]; // Se obtiene exchange aleatorio
    setSelectExchangeSell(exchangeRandomSell); // Se envía objeto de exchange aleatorio    
    setSelectExchangeSellOperacion(exchangeRandomSell); // Se envía valor de exchange venta a variable de estado para la tabla

    // Se obtiene valor aleatorio de roi

    const redesPermitidas = ['Cosmos', 'Arbitrum', 'Solana', 'chainlink']; // Se obtienen cryptos para roi hasta 0.30
    let roiAleatorio;

    if (redesPermitidas.includes(valueSelect)) {
      roiAleatorio = generarRoiGrupo1(); // Se obtiene roi aleatorio
      setValueRoi(roiAleatorio); // Se envía valor de roi a la variable de estado
    } else {
      // Se obtienen cryptos para roi hasta 0.32
      roiAleatorio = generarRoiGrupo2(); // Se obtiene roi aleatorio
      setValueRoi(roiAleatorio); // Se envía valor de roi a la variable de estado
    }

    // Se obtiene valor actual de criptomoneda para exchange de compra y se envía precio de compra y venta a selects de exchanges

    (async () => {
      const precioCrypto = await PrecioCrypto(valueCrypto, exchangeRandomBuy);

      const valueBuy = precioCrypto!.toFixed(10);
      const valueSell = (
        (parseFloat(precioCrypto!.toString()) * parseFloat(roiAleatorio)) / 100 +
        parseFloat(precioCrypto!.toString())
      ).toFixed(10);

      setSelectValueBuy([{ value: `${valueBuy}`, label: `${valueBuy}` }]); // Se envía precio de compra a select
      setSelectValueSell([{ value: `${valueSell}`, label: `${valueSell}` }]); // Se envía precio de venta a select

      setSelectValueBuyOperacion([{ value: `${valueBuy}`, label: `${valueBuy}` }]); // Se envía precio de compra a select para tabla de operaciones
      setSelectValueSellOperacion([{ value: `${valueSell}`, label: `${valueSell}` }]); // Se envía precio de venta a select para tabla de operaciones

    })();

  };

  // Se obtiene resolución de pantalla

  const [widthScreen, setWidthScreen] = useState(window.innerWidth);
  const updateDimensions = () => {
    setWidthScreen(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  return (
    <Paper sx={{ p: { xs: 4, sm: 8, md: 8 }, height: 1, marginBottom: 2 }}>
      <Typography
        variant="h4"
        color="common.white"
        mb={6}
        style={{
          fontSize:
            widthScreen < 331
              ? 'calc(0.65rem + 0.65vw)'
              : widthScreen < 738
                ? 'calc(0.96rem + 0.96vw)'
                : widthScreen < 1600
                  ? 'calc(0.74rem + 0.74vw)'
                  : widthScreen < 2001
                    ? 'calc(0.68rem + 0.68vw)'
                    : 'calc(0.61rem + 0.72vw)',
        }}
      >
        Arbitraje manual
        <IoIosRocket className="ms-1" style={{ transform: 'translate(10px,3px)' }} />
      </Typography>

      <Typography
        variant="subtitle1"
        color="#3c78f2"
        mb={6}
        style={{
          fontSize:
            widthScreen < 331
              ? 'calc(0.57rem + 0.57vw)'
              : widthScreen < 738
                ? 'calc(0.83rem + 0.83vw)'
                : widthScreen < 1600
                  ? 'calc(0.66rem + 0.66vw)'
                  : widthScreen < 2001
                    ? 'calc(0.60rem + 0.60vw)'
                    : 'calc(0.61rem + 0.61vw)',
        }}
      >
        * Seleccione la moneda:
      </Typography>

      <Grid container spacing={0}>
        <Grid item xs={widthScreen < 738 ? 12 : 5}>
          <span style={{ width: '100%' }}>
            <Select
              styles={customStylesCryptos}
              menuPlacement="auto"
              menuPosition={'fixed'}
              options={arrayCryptos}
              placeholder="Clic aquí"
              value={Object.keys(selectCrypto).length > 0 ? selectCrypto : ''}
              onChange={(e) => seleccionarMoneda(e)}
            />
          </span>
        </Grid>

        {widthScreen > 737 && (
          <Grid
            container
            item
            xs={2}
            alignItems="center"
            justifyContent="center"
            direction="row"
            mt={-5}
          >
            <FaExchangeAlt size={20} color="#3c78f2" className="ms-1" />
          </Grid>
        )}

        <Grid item xs={widthScreen < 738 ? 12 : 5} mt={widthScreen < 738 ? 8 : 0}>
          <Stack direction="row" spacing={1} mb={5}>
            <Chip
              icon={<FlipCameraAndroidIcon style={{ margin: '0px', fontSize: '1.8em' }} />}
              label={
                <Typography
                  component="h1"
                  fontSize={
                    widthScreen < 738
                      ? 'calc(0.75rem + 0.75vw)'
                      : widthScreen < 1300
                        ? 'calc(0.69rem + 0.69vw)'
                        : widthScreen < 1600
                          ? 'calc(0.61rem + 0.61vw)'
                          : 'calc(0.62rem + 0.62vw)'
                  }
                  style={{ display: 'inline-block' }}
                >
                  {' '}
                  ROI = {valueRoi}
                  {'% '}
                </Typography>
              }
              variant="outlined"
              color="primary"
              style={{ width: '100%', height: '40px' }}
            />
          </Stack>
        </Grid>
      </Grid>

      <Typography
        variant="subtitle1"
        color="#3c78f2"
        mb={6}
        mt={widthScreen < 738 ? 2 : 4}
        style={{
          fontSize:
            widthScreen < 331
              ? 'calc(0.57rem + 0.57vw)'
              : widthScreen < 738
                ? 'calc(0.83rem + 0.83vw)'
                : widthScreen < 1600
                  ? 'calc(0.66rem + 0.66vw)'
                  : widthScreen < 2001
                    ? 'calc(0.60rem + 0.60vw)'
                    : 'calc(0.61rem + 0.61vw)',
        }}
      >
        Exchange automático IA:
      </Typography>

      <Grid container spacing={0}>
        <Grid item xs={widthScreen < 738 ? 12 : 7}>
          <Stack direction="row" spacing={1} mb={5}>
            <Chip
              icon={
                <CurrencyExchangeIcon
                  style={{
                    margin: '1.5px',
                    fontSize:
                      widthScreen < 331
                        ? 'calc(0.62rem + 0.62vw)'
                        : widthScreen < 738
                          ? 'calc(0.68rem + 0.68vw)'
                          : widthScreen < 1600
                            ? 'calc(0.56rem + 0.56vw)'
                            : widthScreen < 2001
                              ? 'calc(0.55rem + 0.55vw)'
                              : 'calc(0.46rem + 0.46vw)',
                  }}
                />
              }
              label={
                <Typography
                  component="h3"
                  style={{
                    fontSize:
                      widthScreen < 331
                        ? 'calc(0.62rem + 0.62vw)'
                        : widthScreen < 738
                          ? 'calc(0.68rem + 0.68vw)'
                          : widthScreen < 1600
                            ? 'calc(0.56rem + 0.56vw)'
                            : widthScreen < 2001
                              ? 'calc(0.49rem + 0.49vw)'
                              : 'calc(0.46rem + 0.46vw)',
                  }}
                >
                  {' '}
                  Comprar{' '}
                </Typography>
              }
              size="medium"
              variant="outlined"
              color="primary"
            />
          </Stack>
        </Grid>
        {widthScreen > 737 && (
          <EtiquetaChip text={'Vender'} marginTop={0} widthScreen={widthScreen} />
        )}
      </Grid>

      <Grid container spacing={0}>
        <ExchangeCompra
          exchangeSize={widthScreen < 738 ? 5 : 2}
          precioSize={widthScreen < 738 ? 7 : 3}
          widthScreen={widthScreen}
          arrayExchange={arrayExchange}
          selectExchangeBuy={selectExchangeBuy}
          setSelectExchangeBuy={setSelectExchangeBuy}
          selectValueBuy={selectValueBuy}
        />
        {widthScreen < 738 && (
          <EtiquetaChip text={'Vender'} marginTop={8} widthScreen={widthScreen} />
        )}

        {widthScreen > 737 && (
          <Grid
            container
            item
            xs={2}
            alignItems="center"
            justifyContent="center"
            direction="row"
            mt={-4}
          >
            <FaExchangeAlt size={20} color="#3c78f2" className="ms-1" />
          </Grid>
        )}

        {widthScreen < 738 ? (
          <Grid container spacing={0} mt={0}>
            <ExchangeVenta
              exchangeSize={widthScreen < 738 ? 5 : 2}
              precioSize={widthScreen < 738 ? 7 : 3}
              widthScreen={widthScreen}
              arrayExchange={arrayExchange}
              selectExchangeSell={selectExchangeSell}
              setSelectExchangeSell={setSelectExchangeSell}
              selectValueSell={selectValueSell}
            />
          </Grid>
        ) : (
          <ExchangeVenta
            exchangeSize={widthScreen < 738 ? 5 : 2}
            precioSize={widthScreen < 738 ? 7 : 3}
            widthScreen={widthScreen}
            arrayExchange={arrayExchange}
            selectExchangeSell={selectExchangeSell}
            selectValueSell={selectValueSell}
          />
        )}

        <Grid container spacing={0} justifyContent={'center'} alignContent={'center'}>
          <OpenExecute
            widthScreen={widthScreen}
            textBtn="Ejecutar"
            eventClickExecute={eventClickExecute}
            eventInputOperation={eventInputOperation}
            valueRoi={valueRoi}
            selectCrypto={selectCrypto}
            setInputOperation={setInputOperation}
            setSelectCrypto={setSelectCrypto}
            setValueRoi={setValueRoi}
            setSelectExchangeBuy={setSelectExchangeBuy}
            setSelectValueBuy={setSelectValueBuy}
            setSelectExchangeSell={setSelectExchangeSell}
            setSelectValueSell={setSelectValueSell}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default TopProducts;
