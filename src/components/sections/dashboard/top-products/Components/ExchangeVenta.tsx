import { Grid } from '@mui/material';
import { ReactElement /*useEffect, useState,*/ } from 'react';
import Select from 'react-select';

// import TronWeb from 'tronweb';

export const ExchangeVenta = (parameters: any): ReactElement => {
  /*
  // Consultar datos de mysql

  axios.get(`${hostServer}/users`).then(res => {
    const persons = res.data;
    console.log("Datos: ", persons);
  });
  */

  /*
    // Insertar datos en mysql

  const values = {
    idUsers: "123456789",
    nombres: "Andrés David",
    apellidos: "Oviedo Guayara",
    correo: "carsog2008@gmail.com",
    contrasena: "Carsacha2020",
    telefono: "3103000585",
    idLIcencia: "321456789",
    billeteraTron: "TXCVCXSASDASDASDASDASASDEWRERZ",
    saldoTotal: "20000000"
  };

  // Función para guardar datos en mysql
  
  const insertData = async (data: any) => {

    try {
      
      const consult = await axios.post(`${hostServer}/signup`, data);
      const response = consult.data;

      if (response.hasOwnProperty("data")) {
        console.log(response.data);         
      } else {
        console.log(response.error);
      }
      
    } catch (error) {
      console.error('Error inserting data:', error);
    }

  }
  
  console.log(insertData(values));
  */

  // Pruebaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

  //const fullNode = 'https://api.trongrid.io';
  //const solidityNode = 'https://api.trongrid.io';
  //const eventServer = 'https://api.trongrid.io';
  // const privateKey = 'BD6336DFF6CD358C1372E9179EFE7EC621B0BB57EA22D3A218C21F651927DCE0'; // Reemplaza con tu clave privada correcta

  //const tronWeb = new TronWeb(fullNode, solidityNode, eventServer);
  /*
  // Se obtiene el precio actual del trx de la api
  useEffect(() => {

    fetch('https://api.coingecko.com/api/v3/simple/price?ids=tron&vs_currencies=usd')
      .then(response => response.json())
      .then(data => {
        const trxPriceUsd = data.tron.usd;
        tronWeb.trx
          .getAccount('TU7mqtKcWrRFyJ2SacykN9r1pG1yvDaCwR')
          .then((result: any) => {

            const cantidadTRX = result.balance / 1000000;
            // Conversión de TRX a dólares
            const balanceWalletTRX = `$${(cantidadTRX * trxPriceUsd).toFixed(2)}`
            console.log("Balance usdt: ", balanceWalletTRX);

          })
          .catch((error: any) => {
            console.error('Error:', error);
          });
      })
      .catch(error => {
        console.error('Error al obtener el precio:', error);
      });

  }, []);*/

  // Transferir saldo de una billetera saldo Trx a otra -> --------------------------------------------------------

  // const enviar = tronWeb.trx.sendTransaction("TU7mqtKcWrRFyJ2SacykN9r1pG1yvDaCwR", 18000000,'BD6336DFF6CD358C1372E9179EFE7EC621B0BB57EA22D3A218C21F651927DCE0');
  // console.log("enviar: ", enviar);

  // Aqui.............................................................................

  const widthScreen = parameters.widthScreen;
  const arrayExchange = parameters.arrayExchange; // Se obtiene array de valores para exchange
  const startExchangeSell = parameters.selectExchangeSell; // Se obtiene valor inicial para exchange
  const selectExchangeSell = Object.keys(startExchangeSell).length > 0 ? startExchangeSell : ''; // Se valida valor inicial para select
  const selectValueSell =
    Object.keys(parameters.selectValueSell).length > 0 ? parameters.selectValueSell : ''; // Se obtiene y valida valor de venta crypto

  const customStylesExchange = {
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
          ? '35%'
          : widthScreen < 450
          ? '30%'
          : widthScreen < 738
          ? '18%'
          : widthScreen < 830
          ? '33%'
          : widthScreen < 1100
          ? '26%'
          : widthScreen < 1300
          ? '23%'
          : widthScreen < 1480
          ? '18%'
          : widthScreen < 1600
          ? '17%'
          : widthScreen < 1800
          ? '17%'
          : widthScreen < 1900
          ? '14%'
          : widthScreen < 2001
          ? '13%'
          : '42px', // Adjust padding for text
      overflowY: 'auto',
      overflowX: 'auto'
    }),
    singleValue: (provided: any) => ({
      ...provided,
      fontSize:
        widthScreen < 331
          ? 'calc(0.50rem + 0.50vw)'
          : widthScreen < 738
          ? 'calc(0.68rem + 0.68vw)'
          : widthScreen < 856
          ? 'calc(0.68rem + 0.68vw)'
          : widthScreen < 1320
          ? 'calc(0.50rem + 0.50vw)'
          : widthScreen < 1600
          ? 'calc(0.51rem + 0.51vw)'
          : widthScreen < 1800
          ? 'calc(0.50rem + 0.50vw)'
          : 'calc(0.49rem + 0.49vw)',
    }),
    menuList: (provided: any) => ({
      ...provided,
      maxHeight: 'auto',
      overflowY: 'auto',
    }),
    menuPortal: (provided: any) => ({
      ...provided,
      fontSize: widthScreen < 738 ? 'calc(0.65rem + 0.65vw)' : 'calc(0.48rem + 0.48vw)',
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

  return (
    <>
      <Grid item xs={parameters.exchangeSize}>
        <Select
          styles={customStylesExchange}
          menuPlacement="auto"
          menuPosition={'fixed'}
          options={arrayExchange}
          placeholder={
            widthScreen < 331
              ? 'Exchange'
              : widthScreen < 738
              ? 'Exchange'
              : widthScreen < 1350
              ? 'Exch.'
              : widthScreen < 1600
              ? 'Exchange venta'
              : widthScreen < 2001
              ? 'Exchange venta'
              : 'Exchange venta'
          }
          value={selectExchangeSell}
        />
      </Grid>
      <Grid item xs={parameters.precioSize}>
        <Select
          styles={customStylesExchange}
          menuPlacement="auto"
          menuPosition={'fixed'}
          placeholder={
            widthScreen < 331
              ? 'Precio de venta'
              : widthScreen < 738
              ? 'Precio de venta'
              : widthScreen < 1350
              ? 'P. venta'
              : widthScreen < 1600
              ? 'Precio de venta'
              : widthScreen < 2001
              ? 'Precio de venta'
              : 'Precio de venta'
          }
          value={selectValueSell}
          isDisabled={true}
        />
      </Grid>
    </>
  );
};
