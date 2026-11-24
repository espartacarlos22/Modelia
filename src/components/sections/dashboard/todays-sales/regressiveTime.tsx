import { ReactElement, useEffect, useState } from 'react';
import {
  actualizarSaldoTerminoOperacion,
  sumarSaldo,
  obtenerReferentes,
  obtenerReferidos,
  insertarNuevoRegistro
} from '@server/server';

import { formatearNumeroDecimal } from '@/components/common/CalculosMatematicos'
import { Console } from 'console';

const Regressivetime = ({
  emailUser,
  deadline,
  setActiveTime,
  setOperationBalance,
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

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(deadline)); // Estado para almacenar la hora por cada segundo
  const [saldo60FinalOperacion, setSaldo60FinalOperacion] = useState(0); // Variable de estado que guarda el valor del 60% ganado en la operación para sumarlo al saldo total en la base

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(deadline);
      setTimeLeft(newTimeLeft);
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  let hours = timeLeft.hours; // Se obtiene hora de tiempo
  let minutes = timeLeft.minutes; // Se obtienen minutos de tiempo
  let seconds = timeLeft.seconds; // Se obtienen segundos de tiempo
  let valorRoi; // Valor para almacenar el roi

  useEffect(() => {

    // Se modifica objeto para billetera fondos       

    const valorEnOperacion = Number(userData.valorEnOperacion); // Se obtiene valor en operación

    if (valueRoi === 0) {
      valorRoi = Number(userData.roiOperacion);
    }
    else {
      valorRoi = Number(valueRoi);
    }

    // Se calcula operación ganada por el usuario que ejecuta la operación
    const calcularOperacion = (valorEnOperacion * valorRoi) / 100;
    const ganadoOperacion60 = Number(formatearNumeroDecimal(calcularOperacion * 0.60)); // Se trunca valor a 5 dígitos
    const ganadoOperacion40 = calcularOperacion * 0.40;
    const saldoFinalOperado = valorEnOperacion + ganadoOperacion60;
    const nuevoSaldoFondos = Number(userData.saldoTotal) + saldoFinalOperado;

    setSaldo60FinalOperacion(ganadoOperacion60); // Se envía ganadoOperacion60 a la variable de estado

    // console.log("Este es el valor de fee de sostenimiento para cryptoarb para la tabla de registro de operaciones: ", Math.round(ganadoOperacion40 * 10) / 10);

    if (hours < 0 && minutes < 0 && seconds < 0) { // Si el contador de la hora llega a cero

      try {

        // Se crea objeto para billetera operaciones

        const objetoOperaciones = {
          moneda: 'USDT',
          saldoTotal: 0
        }

        setActiveTime(false); // Se desactiva icono de arbitraje        
        setOperationBalance({ ...objetoOperaciones }); // Se envía valor de cero a la billetera de operaciones  

        userData.saldoTotal = nuevoSaldoFondos; // Se añade nuevo saldo al objeto de fondos
        setUserData({ ...userData });  // Se envia objeto de datos para estado de billetera fondos

      } catch (error) {
        // console.error(error);
      }

    } // Fin si el contador de la hora llega a cero

    else {
      setNuevoSaldoTotal(nuevoSaldoFondos); // Se suma saldo operado + lo que habia en fondos
    }

  }, [timeLeft]);

  // Se valida fin de operación

  const newTime = new Date().getTime();
  if (newTime >= deadline) {

    // Se realiza actualización de saldo en la base de datos para el usuario que hizo la operación 

    const actualizarSaldoFinOperacion = async (emailUser: any, saldoFinalOperado: any) => {
      await actualizarSaldoTerminoOperacion(emailUser, saldoFinalOperado);
    };

    // Se llama función para actualizar el resúltado de la operación en la base de datos en la tabla de usuarios
    actualizarSaldoFinOperacion(emailUser, saldo60FinalOperacion);

    const idUserApp = userData.idUser; // se obtiene id del usuario en la app

    /**
    * Se realiza inserción de la operación de arbitraje en la tabla de operaciones arbitraje para el usuario actual
    */

    (async () => {

      const nameTable = "Operaciones_arbitraje"; // Se asigna nombre de la tabla

      // Se obtiene fecha y hora actual

      let f = new Date();
      let fechaHora = `${f.getDate().toString().padStart(2, '0')}-${(f.getMonth() + 1).toString().padStart(2, '0')}-${f.getFullYear()} ${f.getHours().toString().padStart(2, '0')}:${f.getMinutes().toString().padStart(2, '0')}:${f.getSeconds().toString().padStart(2, '0')}`;
      
      let saldo_futuro = Number(userData.valorEnOperacion) +  Number(saldo60FinalOperacion) + Number(userData.saldoTotal);
      saldo_futuro = formatearNumeroDecimal(saldo_futuro); // Se obtiene el saldo a futuro

      const datosOperacion = {        
        "usuario_id": idUserApp,
        "fecha_operacion": fechaHora,
        "crypto": selectCryptoOperacion?.value,
        "exchange_compra": selectExchangeBuyOperacion?.value,
        "precio_compra": selectValueBuyOperacion[0]?.value,
        "exchange_venta": selectExchangeSellOperacion?.value,
        "precio_venta": selectValueSellOperacion[0]?.value,
        "ganancia": saldo60FinalOperacion,
        "monto": userData.valorEnOperacion,
        "roi": valueRoi,
        "saldo_futuro": saldo_futuro,
        "estado": "Pendiente"
      };

      insertarNuevoRegistro(nameTable, datosOperacion); // Se llama función para insertar registro en la tabla de operaciones_arbitraje

    })();

    /**
    * Se realiza actualización de saldos para usuarios referentes     
    */

    (async () => { // Actualiza de forma asíncrona el valor a sumar a los referentes del usuario actual hasta el nivel 3

      const referentes = await obtenerReferentes(idUserApp); // Se hace consulta para sumar ganancia de operación a referido 

      if (referentes?.nivel1) { // Si existe referente de nivel 1 se le suma el 10% de ganancias

        const idNivel1 = referentes?.nivel1; // Se obtiene el id del usuario del nivel 1

        (async () => { // Actualiza de forma asíncrona el valor a sumar al referido directo en la base de datos

          const calculoValorReferente1 = formatearNumeroDecimal(saldo60FinalOperacion * 0.10);
          const sumarvalorDirecto = calculoValorReferente1; // Se suma el 10% de ganancia al referente de 1 nivel              
          await sumarSaldo(idNivel1, sumarvalorDirecto); // Se hace consulta para sumar ganancia de operación al referente 1

        })();

      } // Fin si existe referente de nivel 1 se le suma el 10% de ganancias

      if (referentes?.nivel2) { // Si existe referente de nivel 2 se le suma el 5% de ganancias

        const idNivel2 = referentes?.nivel2; // Se obtiene el id del usuario del nivel 2

        (async () => { // Actualiza de forma asíncrona el valor a sumar al referido directo en la base de datos

          const calculoValorReferente2 = formatearNumeroDecimal(saldo60FinalOperacion * 0.05);
          const sumarvalorDirecto2 = calculoValorReferente2; // Se suma el 5% de ganancia al referente de 2 nivel              
          await sumarSaldo(idNivel2, sumarvalorDirecto2); // Se hace consulta para sumar ganancia de operación al referente 2

        })();

      } // Fin si existe referente de nivel 2 se le suma el 5% de ganancias

      if (referentes?.nivel3) { // Si existe referente de nivel 3 se le suma el 2.5% de ganancias

        const idNivel3 = referentes?.nivel3; // Se obtiene el id del usuario del nivel 3

        (async () => { // Actualiza de forma asíncrona el valor a sumar al referido directo en la base de datos

          const calculoValorReferente3 = formatearNumeroDecimal(saldo60FinalOperacion * 0.025);
          const sumarvalorDirecto3 = calculoValorReferente3; // Se suma el 2.5% de ganancia al referente de 3 nivel              
          await sumarSaldo(idNivel3, sumarvalorDirecto3); // Se hace consulta para sumar ganancia de operación al referente 3

        })();

      } // Fin si existe referente de nivel 3 se le suma el 2.5% de ganancias      

    })(); // Fin actualiza de forma asíncrona el valor a sumar a los referentes del usuario actual hasta el nivel 3


    ////// Pruebas referidos de nivel 1 hasta el 3

    (async () => {

      const referidos = await obtenerReferidos(idUserApp);
      console.log("referidos: ", referidos);

    })();

    // Se llama función para actualizar el resúltado de la operación en la tabla de registro de operaciones

    // ------------------> console.log("Este valor para la tabla de registro de operaciones: ", ganadoOperacion40);

  } // Fin se valida fin de operación


  return (
    <span>
      {hours}h {minutes}m {seconds}s
    </span>
  );

}

/**
 * Función que retorna segundo por segundo el tiempo regresivamente de acuerdo con el tiempo de fecha de terminación
 */

function calculateTimeLeft(deadline: any) {
  const difference = deadline - new Date().getTime();

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}


export default Regressivetime;

