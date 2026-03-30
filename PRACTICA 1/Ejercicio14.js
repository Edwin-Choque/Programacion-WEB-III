/*
14. Proporcione un ejemplo para convertir una promesa en un callback
*/
// Función que retorna una promesa
const leerArchivoPromesa = (nombreArchivo) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nombreArchivo === 'datos.txt') {
        resolve('Contenido del archivo: Datos importantes');
      } else {
        reject(new Error(`Archivo ${nombreArchivo} no encontrado`));
      }
    }, 1000);
  });
};

// Uso con promesa
leerArchivoPromesa('datos.txt')
  .then(contenido => {
    console.log('✓ Promesa:', contenido);
  })
  .catch(error => {
    console.error('✗ Promesa:', error.message);
  });

  /*
  Versión convertida a Callback
  */

  // Convertir a callback usando nuestra utilidad
const leerArchivoCallback = promesaACallback(leerArchivoPromesa);

// Uso con callback (estilo Node.js)
leerArchivoCallback('datos.txt', (error, contenido) => {
  if (error) {
    console.error('✗ Callback:', error.message);
  } else {
    console.log('✓ Callback:', contenido);
  }
});

// Ejemplo con error
leerArchivoCallback('inexistente.txt', (error, contenido) => {
  if (error) {
    console.error('✗ Callback (error):', error.message);
  } else {
    console.log('✓ Callback:', contenido);
  }
});