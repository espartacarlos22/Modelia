import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tytutdqgfaxipvqefmmh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5dHV0ZHFnZmF4aXB2cWVmbW1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk3Nzc3NDQsImV4cCI6MjA2NTM1Mzc0NH0.jfRq0hN3hKXGJcp1S8EuRrDShr9dOIyZOO5n7ZOAO5I';

const supabase = createClient(supabaseUrl, supabaseKey);

/** 
 * Función para obtener usuario por identificación
 */

export async function obtenerUsuarios(email: string) {
  const { data, error } = await supabase
    .from('Usuarios')
    .select('*')
    .eq('email', email)
    .single();

  if (error) {
    console.error('Error al obtener usuarios:', error.message);
  } else {
    console.log('Usuarios:', data);
  }

  return data;
}

/** 
 * Función para obtener consultar referidos de primer nivel
 */

export async function obtenerReferido(idUsuario: any) {
  const { data, error } = await supabase
    .from('Usuarios')
    .select('*')
    .eq('idUser', idUsuario)
    .single();

  if (error) {
    console.error('Error al obtener usuarios:', error.message);
  } else {
    console.log('Usuarios:', data);
  }

  return data;
}

/** 
 * Función para obtener datos de una tabla
 */

export async function obtenerDatosOperacionesArbitraje(tabla: any, campoLlave: string, idUsuario: any) {
  const { data, error } = await supabase
    .from(tabla)
    .select('*')
    .eq(campoLlave, idUsuario) 

  if (error) {
    -console.error('Error al obtener datos:', error.message);
  } else {
    // console.log('Datos:', data);
  }

  return data;
}

/** 
 * Función para actualizar operación de un usuario al finalizar el arbitraje
 */

export async function actualizarDatosFinOperacion(email: string, newData: Record<string, any>) {
  const { data, error } = await supabase
    .from('Usuarios')
    .update(newData)
    .eq('email', email)
    .select(); // Esto te devuelve el usuario actualizado (opcional)

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return null;
  }

  console.log('Usuario actualizado:', data);
  return data;
}

/*
* Función para actualizar campos en la base de datos al inicar la operación de arbitraje
*/

export async function actualizarDatosIniciaOperacion(idUser: any, newData: Record<string, any>) {
  const { data, error } = await supabase.rpc('actualizar_datos_inicia_arbitraje', {
    emailuser: idUser,
    valueroi: newData.roiOperacion,
    horafinaloperation: newData.fechaFinOperacion,
    ultimovaloroperado: newData.ultimoValorOperado,
    pendingoperation: newData.valorEnOperacion
  });

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

/*
* Función para insertar registros en una tabla de la base de datos
*/

export async function insertarNuevoRegistro(tabla: string, datos: Record<string, any>) {
  const { data, error } = await supabase
    .from(tabla)
    .insert([datos]) // Se pasa como array de objetos
     // .select(); // Opcional: devuelve el nuevo registro insertado

  if (error) {
    return error;
  }

  return data;
}

/*
* Función para sumar saldos de forma concurrente en un solo id desde múltiples usuario
*/

export async function actualizarSaldoTerminoOperacion(idUser: any, cantidadAsumar: any) {

  const { data, error } = await supabase.rpc('actualizar_saldo_termina_operacion', {
    emailuser: idUser,
    cantidad: cantidadAsumar
  });

  if (error) {
    // console.error('Error al actualizar usuario:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

/*
* Función para sumar saldos de forma concurrente en un solo id desde múltiples usuario
*/

export async function sumarSaldo(idUser: any, cantidadAsumar: any) {
  const { data, error } = await supabase.rpc('sumar_saldo_de_referido_a_referente', {
    idusuario: idUser,
    cantidad: cantidadAsumar
  });

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

/**
 * Consulta los referidos inferiores hasta el nivel 3 desde una función RPC
 * @param idUser UUID del usuario que desea ver sus referidos
 * @returns Array de referidos con idUser, Nombre, idReferidoPor, saldoTotal y nivel
 */

export async function obtenerReferidos(idUser: string) {
  const { data, error } = await supabase
    .rpc('obtener_referidos_niveles_inferiores', {
      id_user_app: idUser
    });

  if (error) {
    console.error('Error al obtener referidos:', error.message);
    return null;
  }

  // Ya viene como objeto, no hace falta parsear
  return data;
}

/**
 * Consulta los referidos superiores hasta el nivel 3 desde una función RPC
 * @param idUser UUID del usuario que desea ver sus referidos
 * @returns Array de referidos con idUser, Nombre, idReferidoPor y nivel
 */

export async function obtenerReferentes(idUser: string) {
  const { data, error } = await supabase
    .rpc('obtener_referidos_niveles_superiores', {
      id_user_app: idUser
    });

  if (error) {
    console.error('Error al obtener referidos:', error.message);
    return null;
  }

  // Ya viene como objeto, no hace falta parsear
  return data;
}

// obtenerReferidosSuperiores