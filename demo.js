const c = require("./src/dominio/catalogo");
const { jornada, corregir } = require("./src/simulacion");
const { mostrar } = require("./src/reporte");

console.log("1. Catálogo de servicios");

c.listarCatalogo(c.catalogo); // Imprime los nueve servicios y precios.

console.log("2. Mañana de atención y urgencias");

const editor = jornada(); // Atiende y registra a los siete pacientes.
console.log("3. Corrección, deshacer y rehacer"); 

corregir(editor); // Retira y restaura la última visita.
console.log("4. Historiales finales");

mostrar(editor.registro); // Presenta las quince visitas.
console.log("5. Servicio, ruta y paquete");

const servicio = c.buscarServicio(c.catalogo,"Gata"); // Busca la esterilización de gata.

console.log(servicio.nombre,"$"+servicio.precio.toLocaleString("es-CO")); // Presenta la tarifa individual.
console.log(c.rutaDeServicio(c.catalogo,servicio.nombre).join(" → ")); // Muestra la ruta completa.
console.log("Paquete Cirugías: $"+c.precioPaquete(c.cirugias).toLocaleString("es-CO")); // Presenta el total con descuento.
