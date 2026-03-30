//16. Proporcione un ejemplo para migrar una función con promesas a async/await.

//Version con promesa
// Función que obtiene datos de usuario usando promesas
const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuarios = {
        1: { id: 1, nombre: 'Ana García', email: 'ana@email.com' },
        2: { id: 2, nombre: 'Carlos López', email: 'carlos@email.com' }
      };
      
      if (usuarios[id]) {
        resolve(usuarios[id]);
      } else {
        reject(new Error(`Usuario con ID ${id} no encontrado`));
      }
    }, 1000);
  });
};

// Uso con promesas
console.log('=== Versión Promesas ===');
obtenerUsuarioPromesa(1)
  .then(usuario => {
    console.log('✓ Usuario encontrado:', usuario);
    return usuario;
  })
  .catch(error => {
    console.error('✗ Error:', error.message);
  });


  //Version  migrada a Async/Await
  // Migración a async/await
const obtenerUsuarioAsync = async (id) => {
  // Simulación de operación asíncrona
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuarios = {
        1: { id: 1, nombre: 'Ana García', email: 'ana@email.com' },
        2: { id: 2, nombre: 'Carlos López', email: 'carlos@email.com' }
      };
      
      if (usuarios[id]) {
        resolve(usuarios[id]);
      } else {
        reject(new Error(`Usuario con ID ${id} no encontrado`));
      }
    }, 1000);
  });
};

// Uso con async/await
console.log('\n=== Versión Async/Await ===');
async function mostrarUsuario() {
  try {
    const usuario = await obtenerUsuarioAsync(1);
    console.log('✓ Usuario encontrado:', usuario);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}
mostrarUsuario();