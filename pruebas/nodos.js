const { Nodo } = require("../src/Nodo"); // Importa Nodo para usarlo en este archivo.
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
    } // Termina este bloque.
} // Termina este bloque.
mostrar(); // Presenta las tres visitas.
let total = 0; // Inicializa el acumulador de pesos.
let actual = cabeza; // Reinicia el recorrido.
while (actual !== null) { // Visita toda la cadena.
    total += actual.dato.costo; // Suma el valor de esta atención.
    actual = actual.siguiente; // Avanza una posición.
} // Termina este bloque.
console.log("Costo total: $" + total.toLocaleString("es-CO")); // Separa los miles en formato colombiano.
nodo1.siguiente = null; // Rompe el primer enlace a propósito.
console.log("Enlace perdido"); // Identifica el segundo escenario.
mostrar(); // Solo alcanza la vacunación.
nodo1.siguiente = nodo2; // Restaura el historial.
