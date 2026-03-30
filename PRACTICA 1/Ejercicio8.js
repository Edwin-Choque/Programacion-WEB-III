/*
8. Realizar un código para ejecutar una función callback después 2 segundos.
*/
const esperar = (callback) =>{
    setTimeout(()=>{
        callback();
    },2000);
}

esperar(()=>{
    console.log("Pasaron 2 segundos")
})