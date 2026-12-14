<<<<<<< HEAD
const { Nodo } = require("../src/estructuras/Nodo"); // Importa Nodo para usarlo en este archivo.
const nodo1 = new Nodo({fecha:"02/02", motivo:"Vacunación anual", veterinario:"Dra. Ríos", costo:85000}); // Crea la primera visita.
const nodo2 = new Nodo({fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez", costo:40000}); // Crea el control.
const nodo3 = new Nodo({fecha:"20/05", motivo:"Limpieza dental", veterinario:"Dra. Ríos", costo:150000}); // Crea la última visita.
nodo1.siguiente = nodo2; // Enlaza febrero con marzo.
nodo2.siguiente = nodo3; // Enlaza marzo con mayo.
const cabeza = nodo1; // Conserva el inicio para repetir el recorrido.
function mostrar() { // Imprime solo los nodos alcanzables.
    let actual = cabeza; // Comienza por la vacunación.
    while (actual !== null) { // Continúa mientras quede un nodo.
        console.log(actual.dato); // Muestra la visita completa.
        actual = actual.siguiente; // Sigue el enlace siguiente.
    } // Termina el ciclo.
} // Termina la función mostrar.
mostrar(); // Presenta las tres visitas.
let total = 0; // Inicializa el acumulador de pesos.
let actual = cabeza; // Reinicia el recorrido.
while (actual !== null) { // Visita toda la cadena.
    total += actual.dato.costo; // Suma el valor de esta atención.
    actual = actual.siguiente; // Avanza una posición.
} // Termina el ciclo.
console.log("Costo total: $" + total.toLocaleString("es-CO")); // Separa los miles en formato colombiano.
nodo1.siguiente = null; // Rompe el primer enlace a propósito.
console.log("Enlace perdido"); // Identifica el segundo escenario.
mostrar(); // Solo alcanza la vacunación.
nodo1.siguiente = nodo2; // Restaura el historial.
const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
assert.equal(total,275000); // Comprueba el total de Lola.
assert.equal(nodo3.siguiente,null); // Verifica el extremo de la cadena.
assert.equal(cabeza.siguiente,nodo2); // Confirma la restauración del enlace.
=======
const { Nodo } = require("../src/Nodo");

const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

console.log("=== HISTORIAL CLÍNICO DE LOLA ===");

let actual = cabeza;

while (actual !== null) { //mientras la variable actual esté apuntando a un nodo y no sea null, continúa ejecutando las instrucciones.//
    console.log(actual.dato);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;

while (actual !== null) {
    total = total + actual.dato.costo;
    actual = actual.siguiente;
}

console.log("Costo total: $" + total.toLocaleString("es-CO"));

console.log("Recorrido con enlace perdido:");

nodo1.siguiente = null;

actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

nodo1.siguiente = nodo2;

>>>>>>> 626abcbd371b1d1c692752b3b52bfe8db30bcb64
