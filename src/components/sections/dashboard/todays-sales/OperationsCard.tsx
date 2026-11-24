import { ReactElement, useEffect, useState } from 'react';
import { IoEyeSharp, IoEyeOff } from 'react-icons/io5';
import { Box, Stack, Typography } from '@mui/material';
import Image from '../../../base/Image';
import { SaleItem } from '../../../../data/fund-data';
import Regressivetime from './regressiveTime';
import { formatearNumeroDecimal } from '@/components/common/CalculosMatematicos';

const OperationsCard = ({
  emailUser,
  saleItem,
  data,
  activeTime,
  setActiveTime,
  setOperationBalance,
  horaFinOperacion,
  userData,
  setUserData,
  valueRoi,
  nuevoSaldoTotal,
  setNuevoSaldoTotal,
  selectCryptoOperacion,
  selectExchangeBuyOperacion,
  selectValueBuyOperacion,
  selectExchangeSellOperacion,
  selectValueSellOperacion
}: any): ReactElement => {

  const [verIconoMostrarOperacion, setVerIconoMostrarOperacion] = useState(true); // Variable de estado para cambiar icono eyes y ocultar saldo en billetera de operaciones

  // Se convierte total de cuenta con puntos de decimales y truncando el valor

  const saldoTotal = data.saldoTotal;

  // Se obtiene resolución de pantalla

  const [widthScreen, setWidthScreen] = useState(window.innerWidth);
  const updateDimensions = () => {
    setWidthScreen(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Función para cambiar el icono de la billetera de operaciones y ocultar el saldo

  const ocultarSaldoBilleteraOperaciones = () => {
    setVerIconoMostrarOperacion(!verIconoMostrarOperacion); // Se envía valor contrario al actual 
  }

  // Función para contar la cantidad de dígitos de un valor

  const contarDigitos = (valor: any) => {
    const cantidadDigitos = valor.toString().replace(/[^0-9]/g, '').length;
    return '*'.repeat(cantidadDigitos);
  }

  // const iconoOperacion = localStorage.getItem('iconoOperacion'); // Se obtiene el icono de operación del local storage

  return (
    <Stack
      gap={6}
      p={4}
      borderRadius={4}
      height={1}
      style={{
        backgroundImage:
          'radial-gradient(circle at 37.72% -19.64%, #3c78f2 0, #3c78f2 50%, #3c78f2 100%)',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ width: '100%' }} id="divOperacion">
        {activeTime === true ? (
          <div
            className="loader"
            style={{
              fontSize:
                widthScreen < 350
                  ? '0.85vw'
                  : widthScreen < 500
                    ? '0.95vw'
                    : widthScreen < 738
                      ? '0.65vw'
                      : widthScreen < 900
                        ? '0.35vw'
                        : widthScreen < 1300
                          ? '0.30vw'
                          : widthScreen < 1600
                            ? '0.32vw'
                            : '0.30vw',
              transform: `translateY(${widthScreen < 350
                ? '7px'
                : widthScreen < 500
                  ? '8px'
                  : widthScreen < 738
                    ? '12px'
                    : widthScreen < 900
                      ? '12px'
                      : widthScreen < 1300
                        ? '15px'
                        : widthScreen < 1600
                          ? '15px'
                          : '18px'
                })`,
            }}
          ></div>
        ) : (
          <Image
            src={saleItem.icon}
            alt={saleItem.subtitle}
            tabIndex={-1} // Evita que el foco llegue con el teclado
            width={
              widthScreen < 350
                ? '5.5vw'
                : widthScreen < 500
                  ? '5.5vw'
                  : widthScreen < 738
                    ? '2.7vw'
                    : widthScreen < 900
                      ? '2.2vw'
                      : widthScreen < 1300
                        ? '2vw'
                        : widthScreen < 1600
                          ? '1.70vw'
                          : '1.75vw'
            }
            height={
              widthScreen < 350
                ? '5.5vw'
                : widthScreen < 500
                  ? '5.5vw'
                  : widthScreen < 738
                    ? '2.7vw'
                    : widthScreen < 900
                      ? '2.2vw'
                      : widthScreen < 1300
                        ? '2vw'
                        : widthScreen < 1600
                          ? '1.70vw'
                          : '1.75vw'
            }
            style={
              widthScreen < 900
                ? { marginBottom: '-0.3vw', marginLeft: '8%', outline: 'none', userSelect: 'none' }
                : widthScreen < 1300
                  ? { marginBottom: '-0.3vw', marginLeft: '7%', outline: 'none', userSelect: 'none' }
                  : widthScreen < 1600
                    ? { marginBottom: '-0.3vw', marginLeft: '6%', outline: 'none', userSelect: 'none' }
                    : { marginBottom: '-0.3vw', marginLeft: '6%', outline: 'none', userSelect: 'none' }
            }
          />
        )}

        <div style={{ float: 'right' }}>
          {verIconoMostrarOperacion ? (
            <IoEyeSharp
              color="#fff"
              style={{ marginRight: '5px', cursor: 'pointer' }}  /* 👈 cambia el puntero al pasar el mouse }} */
              size={
                widthScreen < 350
                  ? '6.8vw'
                  : widthScreen < 500
                    ? '6vw'
                    : widthScreen < 738
                      ? '4.5vw'
                      : widthScreen < 900
                        ? '3vw'
                        : widthScreen < 1300
                          ? '2.3vw'
                          : widthScreen < 1600
                            ? '1.9vw'
                            : '1.9vw'
              }
              onClick={() => ocultarSaldoBilleteraOperaciones()}
            />
          ) : (
            <IoEyeOff
              color="#fff"
              style={{ marginRight: '5px', cursor: 'pointer' }}  /* 👈 cambia el puntero al pasar el mouse }} */
              size={
                widthScreen < 350
                  ? '6.8vw'
                  : widthScreen < 500
                    ? '6vw'
                    : widthScreen < 738
                      ? '4.5vw'
                      : widthScreen < 900
                        ? '3vw'
                        : widthScreen < 1300
                          ? '2.3vw'
                          : widthScreen < 1600
                            ? '1.9vw'
                            : '1.9vw'
              }
              onClick={() => ocultarSaldoBilleteraOperaciones()}
            />
          )}
        </div>

      </div>

      <Box className="text-center">
        <Typography
          variant="h4"
          color="common.white"
          tabIndex={-1} // Evita que el foco llegue con el teclado
          mt={widthScreen < 738 ? -3.5 : widthScreen < 1300 ? -4 : widthScreen < 1600 ? -4 : -4}
          mb={5}
          fontSize={
            widthScreen < 738
              ? 'calc(0.90rem + 0.90vw)'
              : widthScreen < 1300
                ? 'calc(0.80rem + 0.80vw)'
                : widthScreen < 1600
                  ? 'calc(0.84rem + 0.84vw)'
                  : 'calc(0.93rem + 0.93vw)'
          }
          style={{
            outline: 'none',
            userSelect: 'none'
          }}
        >
          {' '}
          <span
            style={{
              fontSize:
                widthScreen < 738
                  ? 'calc(0.95rem + 0.95vw)'
                  : widthScreen < 1300
                    ? 'calc(0.58rem + 0.58vw)'
                    : widthScreen < 1600
                      ? 'calc(0.59rem + 0.59vw)'
                      : 'calc(0.62rem + 0.62vw)',
            }}
          >
            {' '}
            {data.moneda} {verIconoMostrarOperacion ? data && formatearNumeroDecimal(saldoTotal) : contarDigitos(saldoTotal)}
          </span>
        </Typography>

        {/* <Typography
          variant="body1"
          color="text.secondary"
          mb={2}
          style={{ fontSize: '1rem', fontWeight: 'bold' }}
        >
          {saleItem.subtitle}
        </Typography>*/}

        <Typography
          variant="body2"
          color={saleItem.color}
          lineHeight={0.75}
          tabIndex={-1} // Evita que el foco llegue con el teclado
          style={{
            fontWeight: 'bold',
            fontSize:
              widthScreen < 331
                ? 'calc(0.64rem + 0.64vw)'
                : widthScreen < 738
                  ? 'calc(0.67rem + 0.67vw)'
                  : widthScreen < 1300
                    ? 'calc(0.56rem + 0.56vw)'
                    : widthScreen < 1600
                      ? 'calc(0.50rem + 0.50vw)'
                      : widthScreen < 2001
                        ? 'calc(0.49rem + 0.49vw)'
                        : 'calc(0.51rem + 0.51vw)',
            outline: 'none',
            userSelect: 'none'
          }}
        >
          {activeTime ? (
            <Regressivetime
              emailUser={emailUser}
              deadline={horaFinOperacion}
              setActiveTime={setActiveTime}
              setOperationBalance={setOperationBalance}
              userData={userData}
              setUserData={setUserData}
              valueRoi={valueRoi}
              nuevoSaldoTotal={nuevoSaldoTotal}
              setNuevoSaldoTotal={setNuevoSaldoTotal}
              selectCryptoOperacion={selectCryptoOperacion}
              selectExchangeBuyOperacion={selectExchangeBuyOperacion}
              selectValueBuyOperacion={selectValueBuyOperacion}
              selectExchangeSellOperacion={selectExchangeSellOperacion}
              selectValueSellOperacion={selectValueSellOperacion}
            />
          ) : (
            'Sistema de arbitraje inactivo'
          )}
        </Typography>
      </Box>
    </Stack>
  );
};

export default OperationsCard;
