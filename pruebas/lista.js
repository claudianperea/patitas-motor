const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { ListaEnlazada } = require("../src/ListaEnlazada"); // Importa ListaEnlazada para usarlo en este archivo.
function verificar(lista, datos) { // Revisa tanto los valores como los enlaces.
    assert.deepEqual(lista.aArreglo(), datos); // Compara el orden completo.
    assert.equal(lista.cabeza?.dato ?? null, datos[0] ?? null); // Verifica el primer dato.
    assert.equal(lista.cola?.dato ?? null, datos.at(-1) ?? null); // Verifica el último dato.
    assert.equal(lista.obtenerTamanio(), datos.length); // Contrasta el contador.
    assert.equal(lista.estaVacia(), !datos.length); // Comprueba el indicador de vacío.
    if (datos.length) assert.equal(lista.cola.siguiente, null); // Descarta enlaces después del final.
    if (datos.length === 1) assert.equal(lista.cabeza, lista.cola); // Exige un único nodo compartido.
} // Termina este bloque.
for (const previos of [[], ["A"], ["A","B"]]) { // Prepara los tres tamaños iniciales.
    for (const inicio of [true,false]) { // Ensaya los dos extremos por separado.
        const lista = new ListaEnlazada(); // Aísla cada escenario.
        previos.forEach(x => lista.agregarAlFinal(x)); // Carga el estado previo.
        if (inicio) lista.agregarAlInicio("X"); // Prueba la cabeza.
        else lista.agregarAlFinal("X"); // Prueba la cola.
        verificar(lista, inicio ? ["X",...previos] : [...previos,"X"]); // Valida uno de los seis dibujos.
    } // Termina este bloque.
} // Termina este bloque.
