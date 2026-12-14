function categoria(nombre,servicios = [],subcategorias = []) { // Construye categorías con la misma forma en cada nivel.
    return {nombre,servicios,subcategorias}; // Agrupa servicios locales y ramas hijas.
} // Termina este bloque.
function servicio(nombre,precio) { // Describe un servicio en pesos.
    return {nombre,precio}; // Conserva el valor sin descuento.
} // Termina este bloque.
const especializada = categoria("Especializada",[servicio("Dermatología",110000),servicio("Cardiología",130000)]); // Define las dos especialidades iniciales.
const consultas = categoria("Consultas",[servicio("Consulta general",60000),servicio("Consulta a domicilio",90000)],[especializada]); // Agrupa consultas y especialidades.
const esterilizacion = categoria("Esterilización",[servicio("Gata",280000),servicio("Perra",350000)]); // Separa precios por especie.
const limpieza = categoria("Limpieza dental",[servicio("Con anestesia",150000)]); // Añade el tratamiento dental.
const cirugias = categoria("Cirugías",[],[esterilizacion,limpieza]); // Agrupa las dos ramas quirúrgicas.
const vacunas = categoria("Vacunas",[servicio("Rabia",45000),servicio("Triple felina",85000)]); // Registra las vacunas disponibles.
const catalogo = categoria("Patitas",[],[consultas,cirugias,vacunas]); // Forma la raíz original de nueve servicios.
const ampliado = structuredClone(catalogo); // Aísla el ejemplo ampliado del catálogo original.
ampliado.subcategorias[0].subcategorias[0].subcategorias.push(categoria("Oftalmología",[servicio("Examen ocular",160000)])); // Agrega una especialidad ilustrativa en el cuarto nivel.
function contarServicios(categoria) { // Cuenta servicios de toda la rama.
    let n = categoria.servicios.length; // Incluye los servicios locales incluso en una hoja.
    for (const hija of categoria.subcategorias) n += contarServicios(hija); // Suma los conteos de las hijas.
    return n; // Entrega el total acumulado.
} // Termina este bloque.
function listarCatalogo(categoria,nivel = 0) { // Imprime la jerarquía desde la raíz.
    const margen = "  ".repeat(nivel); // Sangra dos espacios por nivel.
    console.log(margen+categoria.nombre); // Presenta el encabezado actual.
    for (const s of categoria.servicios) console.log(margen+"  "+s.nombre+" $"+s.precio.toLocaleString("es-CO")); // Muestra cada tarifa local.
    for (const hija of categoria.subcategorias) listarCatalogo(hija,nivel+1); // Aumenta la sangría al descender.
} // Termina este bloque.
function profundidad(categoria) { // Cuenta niveles de categorías incluyendo la raíz.
    let mayor = 0; // Una hoja tiene cero niveles inferiores.
    for (const hija of categoria.subcategorias) mayor = Math.max(mayor,profundidad(hija)); // Conserva la rama más profunda.
    return 1+mayor; // Añade el nivel actual.
} // Termina este bloque.
module.exports = { catalogo, ampliado, cirugias, contarServicios, listarCatalogo, profundidad }; // Expone la interfaz pública del módulo.
