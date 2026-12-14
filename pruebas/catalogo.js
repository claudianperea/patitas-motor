const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const c = require("../src/catalogo"); // Importa c para usarlo en este archivo.
assert.equal(c.contarServicios(c.catalogo),9); // Cuenta los servicios originales.
assert.equal(c.profundidad(c.catalogo),3); // Incluye la raíz.
assert.equal(c.contarServicios(c.ampliado),10); // Cuenta el nuevo servicio.
assert.equal(c.profundidad(c.ampliado),4); // Comprueba el nivel adicional.
c.listarCatalogo(c.catalogo); // Presenta el árbol inicial.
c.listarCatalogo(c.ampliado); // Permite comparar la nueva sangría.
