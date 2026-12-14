<<<<<<< HEAD
# Patitas Motor v1.0

Claudia Andrea Perea Mosquera · Tesla · AM · RIWI
Algoritmia 2 · Trayecto 2 · Semana 2

[Repositorio del proyecto](https://github.com/claudianperea/patitas-motor.git) · [Bitácora de los 12 minirretos](bitacora.md)

Motor de consola para una clínica veterinaria en Envigado. Gestiona historiales, turnos por prioridad, correcciones y un catálogo jerárquico. Los datos viven en memoria y se reinician en cada ejecución.

## Ejecutar desde la raíz

Usa Node.js 18 o posterior. Probado con Node.js 24.24.0. No requiere instalar paquetes. Abre una terminal en la carpeta que contiene demo.js.

```bash
node demo.js            # Muestra las cinco secciones de la jornada.
node pruebas/todo.js   # Ejecuta siete grupos de pruebas y reporta OK o FALLA.
```

La demostración imprime el catálogo, la mañana de urgencias, las correcciones, los historiales y la búsqueda de Gata. Las ocho visitas previas y las siete nuevas dejan quince registros. El paquete completo de Cirugías cuesta $702.000.

## Explorar por día

|Día|Comando|Qué revisar|
|---|---|---|
|1| `node pruebas/nodos.js` |Enlace perdido y costo de Lola|
|1| `node pruebas/lista.js` |Extremos e inserciones. Si pasa, termina sin mensajes|
|1| `node src/reporte.js` |Tres historiales iniciales|
|2| `node pruebas/medir.js` |Entrada y salida de 100.000 turnos en ms, en ese orden|
|2| `node src/simulacion.js` |Urgencias, correcciones y reporte|
|3| `node pruebas/catalogo.js` |Árbol original y ampliado|
|3| `node pruebas/recursion.js` |Límite de pila controlado con 100.000 visitas|

Los tutores son ilustrativos. La agenda del sábado no especifica fecha exacta, profesional ni tarifa. Se muestra el día con la hora, «Equipo de turno» y «Sin tarifa». Los totales solo suman importes conocidos. La agenda se recibe ordenada y una urgencia no interrumpe una consulta en curso.

## Organización y costos

En `src/estructuras` están las estructuras básicas. En `src/dominio` están las reglas de la clínica y el catálogo. Para conservar la coherencia de deshacer y rehacer, las modificaciones posteriores a la carga se hacen mediante el mismo Editor.

n representa elementos de una estructura, c categorías, s servicios, h altura y k coincidencias. Se asumen condiciones de costo constante y se excluye el costo de imprimir caracteres.

|Estructura|Principio y uso|Operaciones y tiempo|
|---|---|---|
|Nodo|Enlace a un sucesor|Crear y leer O(1)|
|ListaEnlazada|Secuencial, visitas en orden|Insertar en extremos, consultar tamaño y vacío O(1). Buscar, recorrer, convertir, insertar tras condición y eliminar O(n) en peor caso|
|Map de RegistroClinico|Clave por mascota|Consultar y registrar O(1) promedio con tabla hash|
|Cola|FIFO, espera por llegada|Encolar, desencolar, ver frente, consultar vacío y tamaño O(1)|
|Recepcion|Dos colas FIFO, prioridad de urgencias|Registrar y llamar O(1)|
|Pila|LIFO, último cambio primero|Apilar, desapilar, ver tope, consultar vacío y tamaño O(1)|
|Editor|Dos pilas de acciones|Alta O(1) promedio. Eliminar, deshacer y rehacer hasta O(n) al localizar una posición|
|Catálogo|Árbol de categorías|Contar, listar, sumar, buscar, filtrar y obtener ruta O(c+s) en peor caso. Profundidad O(c). Pila O(h), más O(k) para resultados de rango|
|Lista recursiva|Llamadas sobre sucesores|Tamaño, costo, búsqueda e impresión inversa O(n) en tiempo y pila en peor caso|

=======
# Algoritmia2

# Patitas Motor v0.1

## Descripción

Patitas Motor es un sistema desarrollado en JavaScript
para gestionar los historiales clínicos de una clínica
veterinaria mediante listas simplemente enlazadas.

El sistema permite almacenar, consultar, insertar y
eliminar atenciones clínicas, además de generar reportes
individuales de cada mascota.

## Objetivo

Implementar estructuras de datos y algoritmos que
permitan administrar información de manera organizada
y eficiente.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Visual Studio Code
- Git
- GitHub

## Funcionalidades

- Creación de nodos.
- Inserción al inicio y al final de una lista.
- Recorrido de listas enlazadas.
- Búsqueda de atenciones clínicas.
- Inserción de nodos intermedios.
- Eliminación de nodos.
- Registro de historiales por mascota.
- Cálculo del costo total de las atenciones.
- Consulta de la última vacunación.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   └── lista.js
├── bitacora.md
└── README.md
```

## Instrucciones de ejecución

Para ejecutar este proyecto es necesario tener
Node.js instalado.

### Pruebas de nodos

```bash
node pruebas/nodos.js
```

### Pruebas de listas enlazadas

```bash
node pruebas/lista.js
```

### Reporte de historiales clínicos

```bash
node src/reporte.js
```

## Resultados esperados

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

## Estructuras de datos implementadas

- Nodos.
- Listas simplemente enlazadas.
- Map.

## Autora

- Nombre: Claudia Andrea Perea Mosquera.
- Clan: Tesla.
- Jornada: AM.
- Institución: RIWI.

## Versión

v0.1
>>>>>>> 626abcbd371b1d1c692752b3b52bfe8db30bcb64
