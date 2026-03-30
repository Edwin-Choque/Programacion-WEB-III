/*
9. Crear una promesa que devuelva un mensaje de éxito después de 3 segundos.
*/
const miPromesa = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Éxito después de 3 segundos");
    }, 3000);
  });
};

miPromesa()
  .then((mensaje) => {
    console.log(mensaje); // éxito
  })
  .catch((error) => {
    console.log(error); // error
  })
  .finally(() => {
    console.log("Finalizó");
  });