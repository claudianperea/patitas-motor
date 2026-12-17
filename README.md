# Algoritmia2

# Patitas Motor v0.1

- Claudia Andrea Perea Mosquera· Tesla · AM · RIWI
- Algoritmia 2 · Trayecto 2 · Semana 2

[Repositorio del proyecto](https://github.com/claudianperea/patitas-motor.git) · [Bitácora de los 12 minirretos](bitacora.md)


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

