# Proyecto de Consultas Avanzadas en MongoDB para Big Data

## 🎓 Tarea 4: Almacenamiento y Consultas de Datos en Big Data

Este repositorio contiene la implementación de consultas en **MongoDB** (una base de datos NoSQL orientada a documentos) como parte de un ejercicio académico enfocado en el manejo y análisis de grandes volúmenes de datos (Big Data).

El proyecto demuestra la capacidad de diseñar un modelo de datos flexible y de ejecutar consultas complejas, incluyendo operaciones CRUD, filtros avanzados y pipelines de agregación, sobre un conjunto de datos semiestructurado.

---

## 💡 Caso de Uso: Código Único de Medicamentos Vigentes (Colombia)

El caso de estudio se centra en el análisis del conjunto de datos de **"Código Único de Medicamentos Vigentes"** del Gobierno de Colombia.

| Aspecto | Descripción |
| :--- | :--- |
| **Tecnología** | MongoDB (NoSQL, Orientada a Documentos) |
| **Dataset** | Información sobre medicamentos aprobados en Colombia (código único, nombre, principio activo, concentración, estado de registro, etc.). |
| **Modelo de Datos** | Colección única (`medicamentos`) con un modelo de documento embebido (denormalizado) para optimizar las operaciones de lectura. |
| **Objetivo** | Diseñar un modelo de datos eficiente y ejecutar consultas analíticas para apoyar la toma de decisiones en el sector farmacéutico. |

## 🛠️ Requisitos Previos

Para ejecutar las consultas contenidas en este repositorio, necesitarás:

1.  **MongoDB Server:** Instalado y en ejecución (versión 4.0+ recomendada).
2.  **`mongosh` o MongoDB Compass:** Para interactuar con la base de datos.
3.  **Dataset:** El conjunto de datos de medicamentos debe estar cargado en una base de datos llamada `medicamentos_db` en la colección `medicamentos`.

## 🚀 Estructura del Proyecto

El código de las consultas está organizado en el directorio `src/` para una mejor modularidad:

```
.
├── src/
│   ├── aggregation_queries.js  # Consultas de Agregación (Pipeline)
│   ├── crud_queries.js         # Consultas CRUD (Create, Read, Update, Delete)
│   ├── filter_queries.js       # Consultas con Filtros y Operadores ($regex, $gte, $ne)
│   └── setup_data.js           # Script de configuración inicial e índices
└── README.md
```

## ⚙️ Configuración y Carga de Datos

### 1. Inicializar la Base de Datos e Índices

Ejecuta el script `setup_data.js` para crear la base de datos `medicamentos_db` y aplicar los índices recomendados para optimizar el rendimiento de las consultas:

```bash
mongosh < src/setup_data.js
```

### 2. Cargar el Dataset

El script `setup_data.js` asume que el dataset de medicamentos ya ha sido pre-procesado y está listo para ser importado. Si tienes el archivo JSON del dataset (por ejemplo, `medicamentos.json`), utiliza la herramienta `mongoimport`:

```bash
# Ejemplo de comando para cargar el dataset (ajusta la ruta del archivo)
mongoimport --db medicamentos_db --collection medicamentos --file /ruta/al/medicamentos.json --jsonArray
```

## 🔍 Ejecución de Consultas

Una vez que la base de datos está configurada y los datos cargados, puedes ejecutar los archivos de consulta directamente con `mongosh`.

### 1. Consultas CRUD (`crud_queries.js`)

Este archivo contiene ejemplos de operaciones básicas para la gestión de documentos:

```bash
mongosh < src/crud_queries.js
```

| Operación | Descripción |
| :--- | :--- |
| `insertOne()` | Inserta un documento de prueba. |
| `find()` | Selecciona el documento de prueba. |
| `updateOne()` | Actualiza el estado de registro del documento. |
| `deleteOne()` | Elimina el documento de prueba. |

### 2. Consultas con Filtros (`filter_queries.js`)

Este archivo demuestra el uso de operadores avanzados para la selección de datos:

```bash
mongosh < src/filter_queries.js
```

| Consulta | Operador | Propósito |
| :--- | :--- | :--- |
| Filtro por Titular | Coincidencia Exacta | Identificar medicamentos de un laboratorio específico (`"TECNOQUIMICAS S.A."`). |
| Filtro por Rango | `$gte` y `$lte` | Buscar medicamentos con concentración entre 100mg y 500mg. |
| Búsqueda de Patrón | `$regex` | Encontrar productos que contengan la palabra `"DOLEX"` (insensible a mayúsculas/minúsculas). |
| Exclusión | `$ne` | Excluir medicamentos con una forma farmacéutica específica (`"TABLETA"`). |

### 3. Consultas de Agregación (`aggregation_queries.js`)

Estas consultas utilizan el **Aggregation Pipeline** para realizar análisis estadísticos y resumir los datos, lo cual es fundamental en Big Data:

```bash
mongosh < src/aggregation_queries.js
```

| Análisis | Etapas Clave | Objetivo Analítico |
| :--- | :--- | :--- |
| **Medicamentos por Vía de Administración** | `$group`, `$sum`, `$sort`, `$limit` | Entender la distribución de medicamentos según su forma de administración (e.g., ORAL, INTRAVENOSA). |
| **Medicamentos por Estado de Registro** | `$group`, `$sum`, `$sort` | Cuantificar el número de registros en cada estado (`Vigente`, `No Vigente`) para gestión de catálogo. |
| **Total de Productos Vigentes por Laboratorio** | `$match`, `$group`, `$sum`, `$sort`, `$limit` | Revelar la estructura del mercado y el nivel de concentración de productos vigentes por laboratorio (Top 10). |
| **Concentración Promedio por Vía de Administración** | `$match`, `$group`, `$avg`, `$sort`, `$limit` | Comparar las diferencias farmacológicas entre vías de administración (e.g., mayor concentración promedio en vía INTRAVENOSA). |

---

## 👨‍💻 Buenas Prácticas de Ingeniería

Este proyecto sigue las siguientes buenas prácticas:

*   **Separación de Responsabilidades:** El código está dividido en archivos lógicos (`crud`, `filter`, `aggregation`).
*   **Documentación:** Uso de un `README.md` completo para describir el proyecto, la configuración y la ejecución.
*   **Optimización:** Inclusión de la creación de **índices** en `setup_data.js` para mejorar el rendimiento de las consultas.
*   **Control de Versiones:** Uso de un archivo `.gitignore` para excluir archivos innecesarios del repositorio.

**Autor:** Eusebio Muñoz (Implementación) / Manus AI (Estructura y Documentación)
**Fecha:** Noviembre 2025
