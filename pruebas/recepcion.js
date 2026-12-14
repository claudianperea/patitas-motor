const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { Recepcion } = require("../src/dominio/Recepcion"); // Importa Recepcion para usarlo en este archivo.
const { simular } = require("../src/simulacion"); // Importa simular para usarlo en este archivo.
const orden = simular(); // Ejecuta el sábado de la guía.
assert.deepEqual(orden.map(t=>t.mascota), ["Toby","Luna","Kira","Rocky","Max","Simón","Nala"]); // Compara el orden con el cálculo manual.
assert.deepEqual(orden.map(t=>t.inicio), ["8:00","8:20","8:40","9:00","9:20","9:40","10:00"]); // Comprueba los inicios.
assert.deepEqual(orden.map(t=>t.espera), [0,10,15,0,75,80,80]); // Revisa las esperas en minutos.
assert.deepEqual(simular([]), []); // Prueba una mañana sin llegadas.
const sala = new Recepcion(); // Prueba la prioridad entre turnos simultáneos.
for (const turno of [orden[0],orden[1],orden[2]]) sala.registrarLlegada(turno); // Coloca un general y dos urgencias.
for (const i of [1,2,0]) assert.equal(sala.llamarSiguiente(),orden[i]); // Respeta FIFO dentro de urgencias.
assert.equal(sala.llamarSiguiente(),null); // Comprueba la salida de sala vacía.
const { Editor } = require("../src/dominio/Editor"); // Importa Editor para usarlo en este archivo.
const { cargar } = require("../src/reporte"); // Importa cargar para usarlo en este archivo.
const editor = new Editor(cargar()); // Parte de los historiales iniciales.
simular(undefined,editor); // Procesa los siete turnos.
const fichas = editor.registro.historiales; // Obtiene los historiales finales.
assert.equal(fichas.get("Lola").tamanio,3); // Verifica la corrección del alta equivocada.
for (const t of orden) { // Revisa una a una las siete consultas.
    assert.equal(fichas.get(t.mascota).cola.dato.motivo,t.motivo); // Relaciona paciente y motivo.
} // Termina el ciclo.
assert.equal([...fichas.values()].reduce((n,l)=>n+l.tamanio,0),15); // Comprueba ocho visitas originales más siete nuevas.
