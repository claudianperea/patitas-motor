const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { Cola } = require("../src/estructuras/Cola"); // Importa Cola para usarlo en este archivo.
const cola = new Cola(); // Prepara la sala vacía.
const nombres = ["Lola","Toby","Mía","Max","Kira"]; // Define el orden de llegada esperado.
const turnos = nombres.map((mascota,i) => ({mascota,tutor:"Tutor "+i,horaLlegada:"08:0"+i,motivo:"Control"})); // Crea cinco turnos completos.
turnos.forEach(t => cola.encolar(t)); // Registra las cinco llegadas.
assert.equal(cola.tamanio(), 5); // Comprueba la cantidad inicial.
for (const turno of turnos) { // Compara cada salida con su llegada.
    assert.equal(cola.verFrente(), turno); // Consultar mantiene el turno.
    assert.equal(cola.desencolar(), turno); // Extraer respeta FIFO.
} // Termina el ciclo.
assert.equal(cola.desencolar(), null); // Intenta una sexta salida.
assert.equal(cola.frente, null); // Verifica el inicio vacío.
assert.equal(cola.final, null); // Comprueba que no queda una cola antigua.
assert.ok(cola.estaVacia()); // Valida el contador final.
console.log("OK · Cinco turnos FIFO"); // Confirma el recorrido.
