import { createClient } from '@supabase/supabase-js';
import express from 'express';

const supabaseUrl = 'https://avizdlphhdbnvwbuqgzh.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2aXpkbHBoaGRibnZ3YnVxZ3poIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMzU3NDAsImV4cCI6MjExMDcxMTc0MH0.IdiT4WInZNuv1v8jdvlrcv_ASo7vFS9f4yRfhYokiXs';

const supabase = createClient(supabaseUrl, supabaseKey);

// ========================================
// CONFIGURACIÓN DEL SERVIDOR EXPRESS
// ========================================

const app = express();

app.use(express.json());

// ========================================
// REGISTRAR USUARIO
// ========================================

export async function realizaRegistroUsuario(tabla: string, datos: Record<string, any>) {
  const { aceptaMayorEdad, aceptaTerminos, ...datosSinCampos } = datos;

  const datosRegistro = {
    ...datosSinCampos,
    rol: 'Modelo',
    estado: 'Activo',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    codigoEstudio: null
  };

  const { data, error } = await supabase.from(tabla).insert([datosRegistro]).select();

  if (error) {
    throw error;
  }

  return data;
}

// Endpoint HTTP para registrar usuario

app.post('/realizaRegistroUsuario', async (req, res) => {
  try {
    console.log('Datos recibidos:', req.body);

    const resultado = await realizaRegistroUsuario('Usuarios', req.body);

    res.status(200).json({
      exito: true,
      datos: resultado,
    });
  } catch (error: unknown) {
    console.error('Error al registrar usuario:', error);

    const mensaje =
      error instanceof Error ? error.message : 'Error desconocido al registrar usuario';

    res.status(500).json({
      exito: false,
      mensaje,
    });
  }
});

// ========================================
// OBTENER USUARIO POR EMAIL
// ========================================

export async function obtenerUsuarios(email: string) {
  const { data, error } = await supabase.from('Usuarios').select('*').eq('email', email).single();

  if (error) {
    console.error('Error al obtener usuarios:', error.message);
  } else {
    console.log('Usuarios:', data);
  }

  return data;
}

// ========================================
// OBTENER REFERIDO
// ========================================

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

// ========================================
// OBTENER DATOS DE UNA TABLA
// ========================================

export async function obtenerDatosOperacionesArbitraje(
  tabla: string,
  campoLlave: string,
  idUsuario: any,
) {
  const { data, error } = await supabase.from(tabla).select('*').eq(campoLlave, idUsuario);

  if (error) {
    console.error('Error al obtener datos:', error.message);
  }

  return data;
}

// ========================================
// ACTUALIZAR DATOS AL FINALIZAR OPERACIÓN
// ========================================

export async function actualizarDatosFinOperacion(email: string, newData: Record<string, any>) {
  const { data, error } = await supabase
    .from('Usuarios')
    .update(newData)
    .eq('email', email)
    .select();

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return null;
  }

  console.log('Usuario actualizado:', data);

  return data;
}

// ========================================
// ACTUALIZAR DATOS AL INICIAR OPERACIÓN
// ========================================

export async function actualizarDatosIniciaOperacion(idUser: any, newData: Record<string, any>) {
  const { data, error } = await supabase.rpc('actualizar_datos_inicia_arbitraje', {
    emailuser: idUser,
    valueroi: newData.roiOperacion,
    horafinaloperation: newData.fechaFinOperacion,
    ultimovaloroperado: newData.ultimoValorOperado,
    pendingoperation: newData.valorEnOperacion,
  });

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

// ========================================
// ACTUALIZAR SALDO AL TERMINAR OPERACIÓN
// ========================================

export async function actualizarSaldoTerminoOperacion(idUser: any, cantidadAsumar: any) {
  const { data, error } = await supabase.rpc('actualizar_saldo_termina_operacion', {
    emailuser: idUser,
    cantidad: cantidadAsumar,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

// ========================================
// SUMAR SALDO
// ========================================

export async function sumarSaldo(idUser: any, cantidadAsumar: any) {
  const { data, error } = await supabase.rpc('sumar_saldo_de_referido_a_referente', {
    idusuario: idUser,
    cantidad: cantidadAsumar,
  });

  if (error) {
    console.error('Error al actualizar usuario:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
}

// ========================================
// OBTENER REFERIDOS INFERIORES
// ========================================

export async function obtenerReferidos(idUser: string) {
  const { data, error } = await supabase.rpc('obtener_referidos_niveles_inferiores', {
    id_user_app: idUser,
  });

  if (error) {
    console.error('Error al obtener referidos:', error.message);
    return null;
  }

  return data;
}

// ========================================
// OBTENER REFERENTES SUPERIORES
// ========================================

export async function obtenerReferentes(idUser: string) {
  const { data, error } = await supabase.rpc('obtener_referidos_niveles_superiores', {
    id_user_app: idUser,
  });

  if (error) {
    console.error('Error al obtener referentes:', error.message);
    return null;
  }

  return data;
}

// ========================================
// INICIAR SERVIDOR EXPRESS
// ========================================

const PORT = 3001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor Express ejecutándose en puerto ${PORT}`);
});
