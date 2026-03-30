/*
12. Proporcione un ejemplo concreto donde el anidamiento de callbacks se puede
reescribir mejor con async/await haciendo el código más limpio y mantenible.
*/
// Funciones convertidas a Promesas
const buscarVuelo = (destino) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('1. Vuelo encontrado a', destino);
      resolve({ idVuelo: 'MX101', destino, precio: 350 });
    }, 1000);
  });
};

const verificarAsientos = (vuelo) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`2. Verificando asientos para vuelo ${vuelo.idVuelo}`);
      resolve({ ...vuelo, asientosDisponibles: 5 });
    }, 1000);
  });
};

const reservarAsiento = (vuelo) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('3. Reservando asiento...');
      const reservaId = `RES-${Date.now()}`;
      resolve({ ...vuelo, reservaId, estado: 'reservado' });
    }, 1000);
  });
};

const procesarPago = (reserva) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`4. Procesando pago de $${reserva.precio}`);
      // Simulamos posible error de pago
      const pagoExitoso = true;
      if (pagoExitoso) {
        const pagoId = `PAY-${Date.now()}`;
        resolve({ ...reserva, pagoId, pagado: true });
      } else {
        reject(new Error('Pago rechazado: fondos insuficientes'));
      }
    }, 1000);
  });
};

const enviarEmail = (reserva) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`5. Enviando email de confirmación a usuario`);
      resolve({ ...reserva, emailEnviado: true });
    }, 1000);
  });
};

const generarFactura = (reserva) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`6. Generando factura para reserva ${reserva.reservaId}`);
      const facturaId = `FAC-${Date.now()}`;
      resolve({ ...reserva, facturaId });
    }, 1000);
  });
};

// CÓDIGO LIMPIO CON ASYNC/AWAIT
async function realizarReserva(destino) {
  try {
    console.log('Iniciando proceso de reserva...\n');
    
    // Cada operación espera a que la anterior termine
    const vuelo = await buscarVuelo(destino);
    const vueloConAsientos = await verificarAsientos(vuelo);
    const reserva = await reservarAsiento(vueloConAsientos);
    const reservaPagada = await procesarPago(reserva);
    const reservaConEmail = await enviarEmail(reservaPagada);
    const reservaFinal = await generarFactura(reservaConEmail);
    
    console.log('\n Reserva completada exitosamente!');
    console.log('Detalles finales:', reservaFinal);
    
    return reservaFinal;
    
  } catch (error) {
    console.error('\n Error en el proceso de reserva:', error.message);
    // Podríamos implementar lógica de compensación aquí
    throw error;
  }
}

// Ejecutar la función
realizarReserva('Madrid');