/*
11. Proporcione un ejemplo concreto de encadenamiento de promesas.
*/

// Simulamos operaciones asíncronas con setTimeout
const verificarInventario = (producto) => {
  return new Promise((resolve, reject) => {
    console.log(`1. Verificando inventario para ${producto}...`);
    setTimeout(() => {
      const disponible = true;
      if (disponible) {
        resolve({ producto, stock: 10 });
      } else {
        reject(`No hay stock de ${producto}`);
      }
    }, 1000);
  });
};

const procesarPago = (datosProducto) => {
  return new Promise((resolve) => {
    console.log(`2. Procesando pago para ${datosProducto.producto}...`);
    setTimeout(() => {
      const pedidoId = Math.floor(Math.random() * 1000);
      resolve({ ...datosProducto, pedidoId, pagado: true });
    }, 1500);
  });
};

const crearEnvio = (pedido) => {
  return new Promise((resolve) => {
    console.log(`3. Creando envío para pedido #${pedido.pedidoId}...`);
    setTimeout(() => {
      const guia = `ENVIO-${pedido.pedidoId}`;
      resolve({ ...pedido, guia });
    }, 1000);
  });
};

// ENCADENAMIENTO DE PROMESAS
verificarInventario('Laptop Gamer')
  .then((resultadoInventario) => {
    console.log(`✓ Inventario verificado: ${resultadoInventario.stock} unidades disponibles`);
    return procesarPago(resultadoInventario); // Retorna nueva promesa
  })
  .then((resultadoPago) => {
    console.log(`✓ Pago procesado - Pedido #${resultadoPago.pedidoId}`);
    return crearEnvio(resultadoPago); // Retorna nueva promesa
  })
  .then((resultadoEnvio) => {
    console.log(`Envío creado - Guía: ${resultadoEnvio.guia}`);
    console.log('Pedido completado exitosamente!');
  })
  .catch((error) => {
    console.error(` Error: ${error}`);
  });

console.log('Procesando pedido... (esto se ejecuta primero)');
