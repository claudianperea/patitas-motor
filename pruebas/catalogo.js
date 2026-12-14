const assert = require("node:assert/strict"); // Importa assert para usarlo en este archivo.
const c = require("../src/dominio/catalogo"); // Importa c para usarlo en este archivo.
assert.equal(c.contarServicios(c.catalogo),9); // Cuenta los servicios originales.
assert.equal(c.profundidad(c.catalogo),3); // Incluye la raíz.
assert.equal(c.contarServicios(c.ampliado),10); // Cuenta el nuevo servicio.
assert.equal(c.profundidad(c.ampliado),4); // Comprueba el nivel adicional.
c.listarCatalogo(c.catalogo); // Presenta el árbol inicial.
c.listarCatalogo(c.ampliado); // Permite comparar la nueva sangría.
const { catalogo, ampliado, cirugias, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = c; // Selecciona las consultas de la segunda parte.
assert.equal(buscarServicio(catalogo,"Consulta general").precio,60000); // Comprueba el primer nivel comercial.
assert.equal(buscarServicio(ampliado,"Examen ocular").precio,160000); // Desciende al cuarto nivel.
assert.equal(buscarServicio(catalogo,"Peluquería"),null); // Prueba un nombre ausente.
assert.deepEqual(rutaDeServicio(catalogo,"Gata"),["Patitas","Cirugías","Esterilización","Gata"]); // Verifica la ruta quirúrgica.
assert.deepEqual(rutaDeServicio(catalogo,"Rabia"),["Patitas","Vacunas","Rabia"]); // Descarta las ramas anteriores.
assert.equal(rutaDeServicio(ampliado,"Examen ocular").length,5); // Incluye el servicio tras las cuatro categorías.
assert.equal(rutaDeServicio(catalogo,"Peluquería"),null); // Confirma que no hay ruta.
assert.equal(precioPaquete(cirugias),702000); // Descuenta una vez.
assert.equal(precioPaquete(catalogo.subcategorias[2]),117000); // Calcula el paquete de vacunas.
assert.equal(precioPaquete(ampliado.subcategorias[0].subcategorias[0].subcategorias[0]),144000); // Calcula el paquete más profundo.
assert.equal(precioPaquete({servicios:[],subcategorias:[]}),0); // Una categoría vacía vale cero.
assert.deepEqual(serviciosEnRango(catalogo,80000,150000).map(s=>s.nombre),["Consulta a domicilio","Dermatología","Cardiología","Con anestesia","Triple felina"]); // Comprueba los cinco servicios exactos.
assert.equal(serviciosEnRango(ampliado,160000,160000).length,1); // Incluye ambos límites iguales.
assert.deepEqual(serviciosEnRango(catalogo,1,5),[]); // Descarta tarifas fuera de rango.
assert.equal(buscarServicio({servicios:[],subcategorias:[catalogo,null]},"Rabia").precio,45000); // Si siguiera a la rama nula tras encontrar Rabia, fallaría.
