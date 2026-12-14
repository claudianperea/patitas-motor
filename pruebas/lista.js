const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada"); // Importa ListaEnlazada para usarlo en este archivo.
function verificar(lista, datos) { // Revisa tanto los valores como los enlaces.
    assert.deepEqual(lista.aArreglo(), datos); // Compara el orden completo.
    assert.equal(lista.cabeza?.dato ?? null, datos[0] ?? null); // Verifica el primer dato.
    assert.equal(lista.cola?.dato ?? null, datos.at(-1) ?? null); // Verifica el último dato.
    assert.equal(lista.obtenerTamanio(), datos.length); // Contrasta el contador.
    assert.equal(lista.estaVacia(), !datos.length); // Comprueba el indicador de vacío.
    if (datos.length) assert.equal(lista.cola.siguiente, null); // Descarta enlaces después del final.
    if (datos.length === 1) assert.equal(lista.cabeza, lista.cola); // Exige un único nodo compartido.
} // Termina la función verificar.
for (const previos of [[], ["A"], ["A","B"]]) { // Prepara los tres tamaños iniciales.
    for (const inicio of [true,false]) { // Ensaya los dos extremos por separado.
        const lista = new ListaEnlazada(); // Aísla cada escenario.
        previos.forEach(x => lista.agregarAlFinal(x)); // Carga el estado previo.
        if (inicio) lista.agregarAlInicio("X"); // Prueba la cabeza.
        else lista.agregarAlFinal("X"); // Prueba la cola.
        verificar(lista, inicio ? ["X",...previos] : [...previos,"X"]); // Valida uno de los seis dibujos.
    } // Termina el ciclo.
} // Termina el ciclo.
const l = new ListaEnlazada(); // Prepara una cadena para correcciones.
assert.equal(l.buscar(() => true), null); // Busca en vacío.
assert.equal(l.eliminar(() => true), null); // Intenta borrar en vacío.
verificar(l, [...""]); // Revisa los extremos, el orden y el tamaño.
l.agregarAlFinal("A"); // Prepara un nodo único.
verificar(l, [..."A"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.eliminar(x => x==="A"), "A"); // Retira el único nodo.
verificar(l, [...""]); // Revisa los extremos, el orden y el tamaño.
l.agregarAlInicio("A"); // Reinicia la cadena.
verificar(l, [..."A"]); // Revisa los extremos, el orden y el tamaño.
assert.ok(l.insertarDespuesDe(x => x==="A","C")); // Extiende la cola.
verificar(l, [..."AC"]); // Revisa los extremos, el orden y el tamaño.
assert.ok(l.insertarDespuesDe(x => x==="A","B")); // Intercala B.
verificar(l, [..."ABC"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.buscar(x => x!=="A"),"B"); // Encuentra la primera coincidencia.
verificar(l, [..."ABC"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.eliminar(x => x==="X"),null); // Prueba un dato ausente.
verificar(l, [..."ABC"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.eliminar(x => x==="B"),"B"); // Elimina el centro.
verificar(l, [..."AC"]); // Revisa los extremos, el orden y el tamaño.
l.agregarAlFinal("D"); // Amplía el historial.
verificar(l, [..."ACD"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.eliminar(x => x==="A"),"A"); // Retira la cabeza.
verificar(l, [..."CD"]); // Revisa los extremos, el orden y el tamaño.
assert.equal(l.eliminar(x => x==="D"),"D"); // Retira la cola.
verificar(l, [..."C"]); // Revisa los extremos, el orden y el tamaño.
