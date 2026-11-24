import { ReactElement, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import {
  obtenerUsuarios, 
  actualizarDatosIniciaOperacion, 
  actualizarSaldoTerminoOperacion
} from '../../../Server/server'; // Ajusta la ruta al archivo TS

import {formatearNumeroDecimal} from '@/components/common/CalculosMatematicos'

import TodaysSales from '../../components/sections/dashboard/todays-sales/TodaysSales';
import TopProducts from '../../components/sections/dashboard/top-products/TopProducts';
import Operaciones from '../../components/sections/dashboard/RegistroOperaciones/TablaOperaciones';
import Level from '../../components/sections/dashboard/level/Level';
import { SweetAlert } from '../../components/common/SweetAlert';

const Dashboard = (): ReactElement => {

  const [userData, setUserData] = useState({ "saldoTotal": "0" }); // Se define estado que guarda la información del usuario en la app
  const [operationBalance, setOperationBalance] = useState({ "saldoTotal": 0 }); // Se define estado de guarda la información del usuario en la app por operación
  const [valorRoi, setValorRoi] = useState(0); // Estado para almacenar el valor del roi
  const [activeTime, setActiveTime] = useState(false); // Se activa el tiempo para el retorno de operaciones
  const [inputOperation, setInputOperation] = useState(''); // Se define estado que guarda la información del input de operación
  const [pendingOperation, setPendingOperation] = useState(''); // Se define estado que guarda la información del input de operación
  const [nuevoSaldoTotal, setNuevoSaldoTotal] = useState(0); // Estado para almacenar el nuevo saldo total por cada operación
  const [selectCryptoOperacion, setSelectCryptoOperacion] = useState(''); // Estado para almacenar el valor de la cryptomoneda para la tabla de operaciones
  const [selectExchangeBuyOperacion, setSelectExchangeBuyOperacion] = useState(''); // Estado para almacenar el valor del exchange de compra de la cryptomoneda para la tabla de operaciones
  const [selectValueBuyOperacion, setSelectValueBuyOperacion] = useState(''); // Estado para almacenar el valor de compra de la cryptomoneda para la tabla de operaciones
  const [selectExchangeSellOperacion, setSelectExchangeSellOperacion] = useState(''); // Estado para almacenar el valor del exchange de venta de la cryptomoneda para la tabla de operaciones
  const [selectValueSellOperacion, setSelectValueSellOperacion] = useState(''); // Estado para almacenar el valor del exchange de venta de la cryptomoneda para la tabla de operaciones

  // Se obtienen valores del usuario registrado en la plataforma

  const values = {
    email: "maicoldevia@gmail.com" // "danicalde2020@gmail.com" // "maicoldevia@gmail.com" // "carsog2008@gmail.com"
  }

  // Se obtiene datos del usuario de la base de mysql por medio del useEffect

  useEffect(() => {
    const fetchData = async (data: any) => {
      try {

        const consult = await obtenerUsuarios(data.email); // Se realiza consulta del usuario      
        console.log("consult: ", consult);

        if (consult) {

          // Datos fondos        
          const dataFondos = consult;
          const objetoFondos = { ...dataFondos, moneda: 'USD' }
          setUserData({ ...objetoFondos });

          // Datos operaciones
          const dataOperaciones = consult;
          const objetoOperaciones = { ...dataOperaciones, moneda: 'USDT', saldoTotal: '0' }
          setOperationBalance(objetoOperaciones);

          // Se valida si existe una operación en curso

          const terminarOperacion = consult.fechaFinOperacion; // Se obtiene tiempo para terminar operación
          const ultimoValorOperado = parseFloat(consult.valorEnOperacion); // Se obtiene último valor operado

          if (terminarOperacion > 0) { // Si existe un tiempo para terminar operación

            const obtenerTiempoActual = new Date().getTime(); // Se obtiene tiempo de terminación para la operación

            // Aqui falta aplicar operación de ganancias

            if (obtenerTiempoActual < parseInt(terminarOperacion)) { // Se valida tiempo actual con el de finalizar operación

              // Se envía valores a billetera de operaciones

              const objetoOperaciones = { ...operationBalance, moneda: 'USDT', saldoTotal: ultimoValorOperado } // Se crea objeto para billtera operaciones

              setActiveTime(true); // Se muestra tiempo regresivo
              setHoraFinOperacion(parseInt(terminarOperacion)); // Se envia hora final de operación              
              setOperationBalance(objetoOperaciones); // Se envia nuevo saldo a billetera de operaciones

              // Se envía valores a billetera de fondos             

              const saldoTotalFondos = (dataFondos.saldoTotal); // Se obtiene el saldo total de la billetera de fondos
              const saldoTemporalFondos = (parseFloat(saldoTotalFondos) - ultimoValorOperado); // Se resta salto total menos el operado
              const objetoFondos = { ...dataFondos, moneda: 'USD', saldoTotal: saldoTemporalFondos.toString() }
              setUserData({ ...objetoFondos }); // Se envia nuevo saldo a billetera de fondos*/

            } // Fin se valida tiempo actual con el de finalizar operación

            else { // Si la operación ya se pasó del tiempo de finalización

              // const saldoTotalFondos = objetoFondos.saldoTotal; // Se obtiene el saldo total de la billetera de fondos
              const valorEnOperacion = parseFloat(objetoFondos.valorEnOperacion); // Se obtiene valor en operación
              const valorRoi = parseFloat(objetoFondos.roiOperacion); // Se obtiene roi de la base de datos   
              const calcularOperacion = (valorEnOperacion * valorRoi) / 100; // Se cálcula el valor ganado
              const ganadoOperacion60 = formatearNumeroDecimal(calcularOperacion * 0.60); // Se calcula el 60% de lo ganado en la operación
              const ganadoOperacion40 = calcularOperacion * 0.40; // Se calcula el 40% de lo ganado en la operación
              const saldoFinalOperado = valorEnOperacion + ganadoOperacion60; // Suma valor ganado + valor ingresado para operar    
              const nuevoSaldoFondos = parseFloat(userData.saldoTotal) + saldoFinalOperado; // Se crea nuevo saldo total 

              objetoFondos.saldoTotal = nuevoSaldoFondos; // Se añade nuevo saldo al objeto de fondos
              setUserData({ ...objetoFondos });  // Se envia objeto de datos para estado de billetera fondos
                            
              // Se realiza actualización de saldo en la base de datos para el usuario que hizo la operación

              const actualizarSaldoFinOperacion = async (idUser: any, saldoFinalOperado: any) => {
                await actualizarSaldoTerminoOperacion(idUser, saldoFinalOperado);
              };

              // Se llama función para actualizar el resúltado de la operación en la tabla de usuarios
              actualizarSaldoFinOperacion(data.email, ganadoOperacion60);

            } // Fin si la operación ya se pasó del tiempo de finalización

          } // Fin si existe un tiempo para terminar operación

        }
        else {
          throw (consult);
        }

      } catch (error) {
        console.error('Error al obtener datos:', error);
      }
    }

    fetchData(values);
  }, []);

  // Función que envia al estado del input field de operación el valor ingresado

  const handleInputChangeOperation = (event: any) => {
    const valorActual = (event.target.value).replace(",", "."); // Se obtiene el valor actual para operar
    setInputOperation(valorActual); // Se envia valor a la variable de estado
    setPendingOperation(valorActual); // Se envia valor a la variable de estado
  };

  const [horaFinOperacion, setHoraFinOperacion] = useState(0); // Se define estado para almacenar hora final de operación

  // Función para ejecutar operación

  const executeOperation = (valueRoi: any, setOpen: any, setSelectCrypto: any, setValueRoi: any, setSelectExchangeBuy: any, setSelectValueBuy: any, setSelectExchangeSell: any, setSelectValueSell: any) => {

    if (activeTime) { // Si ya existe una operación en curso      

      SweetAlert("error", "Hay una operación en curso", "top-end"); // Se muestra alerta de error  
      return;

    } // Fin si ya existe una operación en curso

    // Se configura saldo para billetera de fondos

    if (userData.hasOwnProperty("saldoTotal")) {

      const saldoFondos = userData.saldoTotal;      

      if (inputOperation === '' || inputOperation === null || inputOperation === undefined || inputOperation == '0' || parseFloat(inputOperation) < 10) { // Si el valor del input de fondos es vacío 

        SweetAlert("error", "Monto mínimo 10 USDT", "top-end"); // Se muestra alerta de error
        return;

      } // Fin si el valor del input de fondos es vacío       

      else if (parseFloat(inputOperation) > parseFloat(saldoFondos)) { // Si el valor del input de fondos es mayor al valor de la billetera        

        // setOpen(false); // Se cierra modal de confirmación operación  
        // setInputOperation(''); // Se envia valor a la variable de estado

        SweetAlert("error", "Saldo insuficiente", "top-end"); // Se muestra alerta de error 
        return;

      } // Fin si el valor del input de fondos es mayor al valor de la billetera  

      else { // Si la operación se ejecuta correctamente

        SweetAlert("confirmar", "Operación éxitosa", "top-end"); // Se muestra alerta de confirmación

        const nuevoSaldo = parseFloat(saldoFondos) - parseFloat(inputOperation);        
        const objetoFondos = { ...userData, saldoTotal: nuevoSaldo.toString(), valorEnOperacion: pendingOperation }

        setUserData({ ...objetoFondos }); // Se envia nuevo saldo a billetera de operaciones
        setSelectCrypto({}); // Se reinicia valor de select moneda
        setValueRoi(0); // Se reinicia valor de input roi
        setInputOperation(''); // Se envia valor a la variable de estado que guarda el valor de operación
        setSelectExchangeBuy({}); // Se reinicia valor de exchange compra
        setSelectValueBuy({}); // Se reinicia valor de precio compra
        setSelectExchangeSell({}); // Se reinicia valor de exchange venta
        setSelectValueSell({}); // Se reinicia valor de precio venta 
        setOpen(false); // Se cierra modal de operaciones

      } // Fin si la operación se ejecuta correctamente

    }

    // Se configura saldo para billetera de operaciones

    if (operationBalance.hasOwnProperty("saldoTotal")) {

      const objetoOperaciones = { ...operationBalance, saldoTotal: parseFloat(inputOperation) }
      setOperationBalance(objetoOperaciones); // Se envia nuevo saldo a billetera de operaciones
      setActiveTime(true); // Se habilita contador de retorno

    }

    // Se obtiene nuevo tiempo para finalizar operación

    const fechaHoy = new Date(); // Se obtiene fecha actual
    // fechaHoy.setHours(fechaHoy.getHours() + 2);  getMinutes()  // Ajustamos la hora aquí. Por ejemplo, para adelantar 1 hora
    fechaHoy.setSeconds(fechaHoy.getSeconds() + 5);  // Ajustamos la hora aquí. Por ejemplo, para adelantar 1 hora
    const horaFinalOperation = new Date(fechaHoy).getTime(); // Se obtiene tiempo de terminación para la operación
    setHoraFinOperacion(horaFinalOperation); // Se envia hora final de operación

    // Objeto para actualizar campos de operación en bases de datos supabase -> Tabla usuarios

    const objecOperation = {
      roiOperacion: valueRoi,
      fechaFinOperacion: horaFinalOperation,
      ultimoValorOperado: inputOperation,
      valorEnOperacion: pendingOperation
    }

    // Se realiza actualización en la base de datos
    const actualizarDatosInicioOperacion = async (email: string, objetoOperacion: Record<string, any>) => {
      await actualizarDatosIniciaOperacion(email, objetoOperacion);
    }

    // Llamada correcta pasando los argumentos
    actualizarDatosInicioOperacion(values.email, objecOperation);
    setValorRoi(valueRoi); // Se envía valor de roi a estado    

  }

  return (
    <>
      <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gap={3.5}>
        <Box gridColumn={{ 'xs': 'span 12', 'sm': 'span 6', '2xl': 'span 6' }} order={{ 'xs': 0 }}>
          <TodaysSales userData={userData} />
        </Box>
        <Box gridColumn={{ 'xs': 'span 12', 'sm': 'span 6', '2xl': 'span 6' }} order={{ 'xs': 1, '2xl': 1 }}>
          <Level
            emailUser={values.email}
            data={operationBalance}
            activeTime={activeTime}
            setActiveTime={setActiveTime}
            setOperationBalance={setOperationBalance}
            horaFinOperacion={horaFinOperacion}
            userData={userData}
            setUserData={setUserData}
            valueRoi={valorRoi}
            nuevoSaldoTotal={nuevoSaldoTotal}
            setNuevoSaldoTotal={setNuevoSaldoTotal}
            selectCryptoOperacion={selectCryptoOperacion}
            selectExchangeBuyOperacion={selectExchangeBuyOperacion}
            selectValueBuyOperacion={selectValueBuyOperacion}
            selectExchangeSellOperacion={selectExchangeSellOperacion}
            selectValueSellOperacion={selectValueSellOperacion}
          />
        </Box>
        <Box gridColumn={{ 'xs': 'span 12', lg: 'span 12' }} order={{ 'xs': 2, '2xl': 2 }}>
          <TopProducts
            eventClickExecute={executeOperation}
            eventInputOperation={handleInputChangeOperation}
            setInputOperation={setInputOperation}
            setSelectCryptoOperacion={setSelectCryptoOperacion}
            setSelectExchangeBuyOperacion={setSelectExchangeBuyOperacion}
            setSelectValueBuyOperacion={setSelectValueBuyOperacion}
            setSelectExchangeSellOperacion={setSelectExchangeSellOperacion}
            setSelectValueSellOperacion={setSelectValueSellOperacion}
          />
        </Box>
        <Box gridColumn={{ 'xs': 'span 12', '2xl': 'span 12' }} order={{ 'xs': 7 }}>
          <Operaciones userData={userData}/>
        </Box>
      </Box>
    </>
  );
};

export default Dashboard;