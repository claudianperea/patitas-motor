const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada"); // Importa ListaEnlazada para usarlo en este archivo.
const { cargar } = require("../src/reporte"); // Importa cargar para usarlo en este archivo.
const grande = new ListaEnlazada(); // Reserva la lista de estrés inicialmente vacía.
assert.equal(grande.tamanioRecursivo(),0); // Valida el caso base del tamaño.
assert.equal(grande.costoTotalRecursivo(),0); // Valida una suma vacía.
assert.equal(grande.buscarRecursivo(()=>true),null); // Valida la ausencia de nodos.
for (const lista of cargar().historiales.values()) { // Prueba Lola, Toby y Mía.
    let total = 0; // Inicializa la suma iterativa.
    lista.recorrer(a=>total+=a.costo); // Construye la referencia iterativa.
    assert.equal(lista.tamanioRecursivo(),lista.obtenerTamanio()); // Compara tamaños.
    assert.equal(lista.costoTotalRecursivo(),total); // Compara importes.
    const vacuna = a=>a.motivo==="Vacunación anual"; // Define un criterio común.
    assert.equal(lista.buscarRecursivo(vacuna),lista.buscar(vacuna)); // Compara coincidencias y ausencias.
    const salida = []; // Captura la salida únicamente durante la prueba.
    const original = console.log; // Conserva la función de impresión.
    try { // Asegura que se recupere la consola.
        console.log = dato=>salida.push(dato); // Intercepta cada visita impresa.
        lista.imprimirAlReves(); // Ejecuta la impresión recursiva real.
    } finally { // Restaura la consola incluso ante errores.
        console.log = original; // Devuelve la salida habitual.
    } // Termina el bloque de control.
    assert.deepEqual(salida,lista.aArreglo().reverse()); // Compara con la inversión iterativa de una copia.
} // Termina el ciclo.
for (let i=0;i<100000;i++) grande.agregarAlFinal({costo:1}); // Construye cien mil visitas.
assert.equal(grande.obtenerTamanio(),100000); // Confirma que la lista está completa.
try { // Aísla la prueba de límite del motor.
    assert.equal(grande.tamanioRecursivo(),100000); // Comprueba el resultado si hay pila suficiente.
    console.log("La pila admitió 100.000 llamadas"); // Informa si este entorno admite la profundidad.
} catch (error) { // Analiza el límite de ejecución.
    if (!(error instanceof RangeError)) throw error; // Propaga fallos ajenos al desbordamiento.
    console.log(error.name,error.message); // Registra la evidencia del límite de pila.
} // Termina el bloque de control.
