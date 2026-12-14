<<<<<<< HEAD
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
=======
const { ListaEnlazada } = require("../src/ListaEnlazada");
const assert = require("node:assert/strict");

// Función para verificar el estado de la lista.

function verificar(lista, esperado) {

    assert.deepEqual(lista.aArreglo(), esperado);

    assert.equal(lista.tamanio, esperado.length);

    assert.equal(
        lista.obtenerTamanio(),
        esperado.length
    );

    assert.equal(
        lista.estaVacia(),
        esperado.length === 0
    );

    if (esperado.length === 0) {

        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);

    } else {

        assert.equal(
            lista.cabeza.dato,
            esperado[0]
        );

        assert.equal(
            lista.cola.dato,
            esperado[esperado.length - 1]
        );

        assert.equal(lista.cola.siguiente, null);

        if (esperado.length === 1) {
            assert.equal(lista.cabeza, lista.cola);
        }
    }
}


console.log("=== PRUEBAS DE INSERCIÓN ===");

// Caso 1: agregar al final de una lista vacía.

const lista1 = new ListaEnlazada();

lista1.agregarAlFinal("A");
verificar(lista1, ["A"]);

console.log("Caso 1: correcto");

// Caso 2: agregar al final con un nodo.

lista1.agregarAlFinal("B");
verificar(lista1, ["A", "B"]);

console.log("Caso 2: correcto");

// Caso 3: agregar al final con varios nodos.

lista1.agregarAlFinal("C");
verificar(lista1, ["A", "B", "C"]);

console.log("Caso 3: correcto");

// Caso 4: agregar al inicio de una lista vacía.

const lista2 = new ListaEnlazada();

lista2.agregarAlInicio("C");
verificar(lista2, ["C"]);

console.log("Caso 4: correcto");

// Caso 5: agregar al inicio con un nodo.

lista2.agregarAlInicio("B");
verificar(lista2, ["B", "C"]);

console.log("Caso 5: correcto");

// Caso 6: agregar al inicio con varios nodos.

lista2.agregarAlInicio("A");
verificar(lista2, ["A", "B", "C"]);

console.log("Caso 6: correcto");

console.log("Las seis pruebas de inserción fueron exitosas.");


console.log("\n=== PRUEBAS DE CASOS BORDE ===");

// Caso 1: eliminar en una lista vacía.

const vacia = new ListaEnlazada();

assert.equal(
    vacia.eliminar(dato => dato === "A"),
    null
);

verificar(vacia, []);

console.log("Caso 1: correcto");

// Caso 2: eliminar el único nodo.

const unica = new ListaEnlazada();

unica.agregarAlFinal("A");
verificar(unica, ["A"]);

assert.equal(
    unica.eliminar(dato => dato === "A"),
    "A"
);

verificar(unica, []);

console.log("Caso 2: correcto");

// Crear una lista para los demás casos.

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal("A");
verificar(lista3, ["A"]);

lista3.agregarAlFinal("B");
verificar(lista3, ["A", "B"]);

lista3.agregarAlFinal("C");
verificar(lista3, ["A", "B", "C"]);

// Caso 3: eliminar la cabeza.

assert.equal(
    lista3.eliminar(dato => dato === "A"),
    "A"
);

verificar(lista3, ["B", "C"]);

console.log("Caso 3: correcto");

// Caso 4: eliminar la cola.

assert.equal(
    lista3.eliminar(dato => dato === "C"),
    "C"
);

verificar(lista3, ["B"]);

console.log("Caso 4: correcto");

// Caso 5: eliminar un dato inexistente.

assert.equal(
    lista3.eliminar(dato => dato === "Z"),
    null
);

verificar(lista3, ["B"]);

console.log("Caso 5: correcto");

// Caso 6: insertar después de la cola.

assert.equal(
    lista3.insertarDespuesDe(
        dato => dato === "B", "C"
    ),
    true
);

verificar(lista3, ["B", "C"]);

console.log("Caso 6: correcto");

console.log("Los seis casos borde fueron exitosos.");

// ===== PRUEBAS ADICIONALES =====

console.log("\n=== PRUEBAS ADICIONALES ===");

// Insertar un nodo intermedio.

assert.equal(
    lista3.insertarDespuesDe(
        dato => dato === "B", "X"
    ),
    true
);

verificar(lista3, ["B", "X", "C"]);

// Buscar un dato existente.

assert.equal(
    lista3.buscar(dato => dato === "X"),
    "X"
);

// Buscar un dato inexistente.

assert.equal(
    lista3.buscar(dato => dato === "Z"),
    null
);

// Eliminar un nodo intermedio.

assert.equal(
    lista3.eliminar(dato => dato === "X"),
    "X"
);

verificar(lista3, ["B", "C"]);

// Insertar después de un dato inexistente.

assert.equal(
    lista3.insertarDespuesDe(
        dato => dato === "Z", "A"
    ),
    false
);

verificar(lista3, ["B", "C"]);

console.log("Todas las pruebas adicionales fueron exitosas.");
>>>>>>> 626abcbd371b1d1c692752b3b52bfe8db30bcb64
