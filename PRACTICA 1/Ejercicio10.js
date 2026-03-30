/*
10. ¿Cuando es conveniente utilizar un callback, y cuando es necesario utilizar una
promesa?
*/

/*
RESPUESTA: 
Los callbacks se utilizan para ejecutar funciones después de 
que otra tarea termina, siendo útiles en operaciones simples y 
cortas. Sin embargo, cuando hay múltiples operaciones asíncronas, 
pueden generar código difícil de leer (callback hell).

Las promesas se utilizan para manejar operaciones asíncronas 
de forma más organizada, permitiendo encadenar acciones con .then(), 
manejar errores con .catch() y mejorar la legibilidad del código.
*/