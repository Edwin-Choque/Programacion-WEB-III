/*
15. Proporcione un ejemplo para convertir un callback en una promesa.
*/

// Función con callback
const esperarCallback = (ms, callback) => {
  setTimeout(() => {
    callback(null, `Esperé ${ms} milisegundos`);
  }, ms);
};

// Uso con callback
esperarCallback(1000, (error, mensaje) => {
  if (error) {
    console.error('Error:', error);
  } else {
    console.log('✓ Callback:', mensaje);
  }
});

//version convertida a promesa

// Convertir a promesa
const esperarPromesa = (ms) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Esperé ${ms} milisegundos`);
    }, ms);
  });
};

// Uso con promesa
esperarPromesa(1000)
  .then(mensaje => console.log('✓ Promesa:', mensaje))
  .catch(error => console.error('Error:', error));

// O usando async/await
async function ejemplo() {
  const mensaje = await esperarPromesa(1000);
  console.log('✓ Async/await:', mensaje);
}
ejemplo();