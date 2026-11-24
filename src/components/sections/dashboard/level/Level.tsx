import { ReactElement, useEffect, useState } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import salesData from '../../../../data/fund-data';
import OperationsCard from '../todays-sales/OperationsCard';


const Level = ({
  emailUser,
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

  // Se obtiene resolución de pantalla

  const [widthScreen, setWidthScreen] = useState(window.innerWidth);
  const updateDimensions = () => {
    setWidthScreen(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  localStorage.setItem('iconoOperacion', 'true'); // Se se envia el icono de operación al local storage
  return (
    <Paper sx={{ p: { xs: 4, sm: 8 }, height: 1 }}>
      <Typography
        variant="h4"
        color="common.white"
        mb={1.25}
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
        Billetera operación
      </Typography>
      <Typography
        variant="subtitle2"
        color="text.disabled"
        mb={6}
        style={{
          fontSize:
            widthScreen < 331
              ? 'calc(0.55rem + 0.55vw)'
              : widthScreen < 738
                ? 'calc(0.71rem + 0.71vw)'
                : widthScreen < 1300
                  ? 'calc(0.59rem + 0.59vw)'
                  : widthScreen < 1600
                    ? 'calc(0.50rem + 0.50vw)'
                    : widthScreen < 2001
                      ? 'calc(0.49rem + 0.49vw)'
                      : 'calc(0.51rem + 0.51vw)',
        }}
      >
        Usdt negociación
      </Typography>
      <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gap={{ xs: 4, sm: 6 }}>
        {salesData.map((saleItem: any) => (
          <Box key={saleItem.id} gridColumn={{ xs: 'span 12', sm: 'span 12', lg: 'span 12' }}>
            <OperationsCard
              emailUser={emailUser}
              saleItem={saleItem}
              data={data}
              activeTime={activeTime}
              setActiveTime={setActiveTime}
              setOperationBalance={setOperationBalance}
              horaFinOperacion={horaFinOperacion}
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
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default Level;
