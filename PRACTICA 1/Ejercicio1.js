/*
1. Crear una función que cuente cuántas veces aparece cada vocal en un texto y devuelva el
resultado en un objeto.
let obj = miFuncion(“euforia”)
console.log(obj) // { a: 1, e: 1, i: 1, o: 1, u: 1 }
*/ 

const miFuncion = (texto) => {
    const palabra = texto.toLowerCase().split("");
    const vocales = new Array(5).fill(0);
    
    for (let i = 0; i < palabra.length; i++) {
        const element = palabra[i];
        if (element =="a"){
            vocales[0]++;
        }
        else if (element =="e"){
            vocales[1]++;
        }
        else if (element =="i"){
            vocales[2]++;
        }
        else if (element =="o"){
            vocales[3]++;
        }
        else if (element =="u"){
            vocales[4]++;
        }
        
    }
    const resultado = { a: vocales[0], e: vocales[1], i: vocales[2], o: vocales[3], u: vocales[4] };
    return resultado;


}

let obj = miFuncion("euforia");
console.log(obj);
