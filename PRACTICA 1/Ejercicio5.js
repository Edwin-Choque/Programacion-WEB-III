/*
5. Crear una función que determine si una cadena es palíndromo (se lee igual al derecho y
al revés).
let band = miFuncion(“oruro”)
console.log(band) // true
let band = miFuncion(“hola”)
console.log(band) // false
*/
const miFuncion = (texto) => {
  const palabra = texto.toLowerCase();
  const invertida = palabra.split("").reverse().join("");
  
  if(invertida==palabra){
    return true; 
  }
  else{
    return false;
  }
};

console.log(miFuncion("oruro")); // true
console.log(miFuncion("hola"));  // false