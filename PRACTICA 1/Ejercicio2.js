/*
2. Crear una función que invierta el orden de las palabras en una frase.
let cad = miFuncion(“abcd”)
console.log(obj) // dcba
*/

const miFuncion= (letra) => {
    const palabra = letra.split("");
    const nuevo = new Array(100);
    for (let i = palabra.length-1; i >= 0; i--) {
        nuevo.push(palabra[i]);
    }
    return nuevo.join("");

}
let cad = miFuncion("abcd")
console.log(cad)