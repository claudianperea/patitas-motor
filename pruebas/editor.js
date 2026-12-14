const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const { Pila } = require("../src/estructuras/Pila"); // Importa Pila para usarlo en este archivo.
const { Editor } = require("../src/dominio/Editor"); // Importa Editor para usarlo en este archivo.
const p = new Pila(); // Prepara la prueba LIFO.
assert.equal(p.desapilar(),null); // Prueba la extracción vacía.
p.apilar("A"); // Guarda el primer valor.
p.apilar("B"); // Coloca B encima.
assert.equal(p.verTope(),"B"); // Consultar deja B en su sitio.
assert.equal(p.tamanio(),2); // Verifica ambos elementos.
assert.deepEqual([p.desapilar(),p.desapilar()],["B","A"]); // Recupera en orden inverso.
assert.ok(p.estaVacia()); // Confirma el vaciado.
const e = new Editor(); // Inicia un registro sin cambios.
assert.equal(e.deshacer(),false); // Comprueba deshacer en vacío.
function comprobar(texto,d,r) { // Valida el historial y las dos pilas.
    assert.deepEqual(e.registro.historiales.get("Lola").aArreglo(),[...texto]); // Comprueba el orden de las visitas.
    assert.equal(e.hechas.tamanio(),d); // Revisa acciones pendientes de deshacer.
    assert.equal(e.revertidas.tamanio(),r); // Revisa acciones que pueden repetirse.
} // Termina la función comprobar.
e.agregar("Lola","A"); // Registra A.
comprobar("A",1,0); // Valida el primer paso.
e.agregar("Lola","B"); // Registra B.
comprobar("AB",2,0); // Conserva las dos entradas.
e.eliminar("Lola",x=>x==="A"); // Retira A.
comprobar("B",3,0); // Solo queda B.
e.deshacer(); // Restaura A al inicio.
comprobar("AB",2,1); // Comprueba el orden restaurado.
e.deshacer(); // Revierte el alta de B.
comprobar("A",1,2); // Quedan dos acciones repetibles.
e.rehacer(); // Repite el alta de B.
comprobar("AB",2,1); // Recupera B.
e.agregar("Lola","C"); // Cambia la secuencia de edición.
comprobar("ABC",3,0); // Descarta el borrado pendiente.
assert.equal(e.rehacer(),false); // Rehacer ya no tiene efecto.
comprobar("ABC",3,0); // Confirma el estado final.
e.eliminar("Lola",x=>x==="B"); // Retira un elemento intermedio.
e.deshacer(); // Recupera su posición.
comprobar("ABC",3,1); // Verifica la reinserción central.
e.rehacer(); // Repite la eliminación.
comprobar("AC",4,0); // Valida el borrado definitivo.
