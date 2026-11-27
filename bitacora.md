# PATITAS MOTOR

## Datos Generales.

**Nombre:** Claudia Andrea Perea Mosquera.

**Clan:** Tesla.

**Jormada:** AM

**Modulo y Semana:** modulo Algoritmia 2, semana 2.

## Introduccion.

Patitas es una clínica veterinaria de barrio en Envigado que atiende perros y gatos, y que creció tanto que su sistema de papel ya no da abasto: los turnos se pierden, las historias clínicas se desordenan y nadie puede deshacer un registro mal hecho. Tú trabajas como desarrollador(a) junior en Nodo Digital, la agencia que construirá el núcleo del nuevo sistema de Patitas. A diferencia de la semana pasada, esta vez no usarás estructuras ya hechas: diseñarás tus propias estructuras de datos desde cero, porque el equipo de Patitas quiere entender y controlar cada operación. Durante toda la semana trabajarás sobre el mismo repositorio, y cada MiniReto agregará una parte del producto final.

## Objetivo general:
Construir la primera versión del motor Patitas (v0.1), implementando desde cero una lista enlazada para gestionar el historial clínico de cada mascota, con operaciones de inserción, recorrido, búsqueda y eliminación que manejan todos los casos borde.

## Reto Dia 1.
**Objetivos de dia 1:** 
- Representar una atención clínica como un nodo y enlazar varios nodos manualmente.
- Implementar una lista enlazada con inserción al inicio y al final en tiempo constante.
- Buscar, insertar en medio y eliminar nodos sin romper la cadena.
- Integrar los historiales de varias mascotas y comparar la lista enlazada con un arreglo. 

### Minireto 1:

#### Diagrama inicial

```mermaid
flowchart TD
    A[Cabeza] --> B["Nodo 1: Vacunación anual"]
    B -->|siguiente| C["Nodo 2: Control de peso"]
    C -->|siguiente| D["Nodo 3: Limpieza dental"]
    D -->|siguiente| E[null]
```

### Diagrama con enlace perdido

```mermaid
flowchart TD
    A[Cabeza] --> B["Nodo 1: Vacunación anual"]
    B --> E[null]
    C["Nodo 2: Control de peso"] --> D["Nodo 3: Limpieza dental"]
    D --> F[null]
```
