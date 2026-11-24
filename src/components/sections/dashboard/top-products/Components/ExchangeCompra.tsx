import { Grid } from '@mui/material';
import { ReactElement } from 'react';
import Select from 'react-select';
import styles from '@/styles.module.css'; // si tienes el alias @ configurado

export const ExchangeCompra = (parameters: any): ReactElement => {
  const widthScreen = parameters.widthScreen; // Se obtiene tamaño de pantalla
  const arrayExchange = parameters.arrayExchange; // Se obtiene array de valores para exchange
  const startExchangeBuy = parameters.selectExchangeBuy; // Se obtiene valor inicial para exchange
  const selectExchangeBuy = Object.keys(startExchangeBuy).length > 0 ? startExchangeBuy : ''; // Se valida valor inicial para select
  const selectValueBuy =
    Object.keys(parameters.selectValueBuy).length > 0 ? parameters.selectValueBuy : ''; // Se obtiene y valida valor de compra crypto

  const customStylesExchange = {
    option: (provided: any, state: any) => ({
      ...provided,
      display: 'flex',
      alignItems: 'center',
      height: '50px', // Adjust height as needed
      padding: '0 10px',
      backgroundImage: `url(${state.data.image})`,
      backgroundSize:
        widthScreen < 360
          ? '7vw 7vw'
          : widthScreen < 560
          ? '4.5vw 4.5vw'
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
    }),
    singleValue: (provided: any) => ({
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
    menuList: (provided: any) => ({
      ...provided,
      maxHeight: 'auto',
      overflowY: 'auto',
      className: styles.optionsList, // Add class name here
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
              ? 'Exchange compra'
              : widthScreen < 2001
              ? 'Exchange compra'
              : 'Exchange compra'
          }
          value={selectExchangeBuy}
        />
      </Grid>
      <Grid item xs={parameters.precioSize}>
        <Select
          styles={customStylesExchange}
          menuPlacement="auto"
          menuPosition={'fixed'}
          placeholder={
            widthScreen < 331
              ? 'Precio de compra'
              : widthScreen < 738
              ? 'Precio de compra'
              : widthScreen < 1350
              ? 'P. compra'
              : widthScreen < 1600
              ? 'Precio de compra'
              : widthScreen < 2001
              ? 'Precio de compra'
              : 'Precio de compra'
          }
          value={selectValueBuy}
          isDisabled={true}
        />
      </Grid>
    </>
  );
};
