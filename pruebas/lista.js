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