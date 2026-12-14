const { Cola } = require("../src/estructuras/Cola"); // Importa Cola para usarlo en este archivo.
const turnos = Array.from({length:100000}, (_,i) => ({mascota:"M"+i,tutor:"T"+i,horaLlegada:"08:00",motivo:"Control"})); // Genera los mismos objetos fuera de la medición.
function medir(entrada,salida) { // Cronometra las dos fases por separado.
    const inicio = performance.now(); // Toma el tiempo de partida.
    for (const turno of turnos) entrada(turno); // Carga cien mil objetos.
    const mitad = performance.now(); // Marca el fin de la carga.
    for (const turno of turnos) { // Vacía en el orden previsto.
        if (salida() !== turno) throw Error("Orden incorrecto"); // Verifica que no se perdió ningún turno.
    } // Termina el ciclo.
    const fin = performance.now(); // Cierra la segunda medición.
    return [(mitad-inicio).toFixed(2),(fin-mitad).toFixed(2)]; // Entrega milisegundos con dos decimales.
} // Termina la función medir.
const cola = new Cola(); // Prepara la implementación enlazada.
const arreglo = []; // Prepara la alternativa indexada.
console.log("Cola", ...medir(t=>cola.encolar(t),()=>cola.desencolar())); // Mide entrada y salida por enlaces.
console.log("Arreglo", ...medir(t=>arreglo.push(t),()=>arreglo.shift())); // Mide push y shift.
