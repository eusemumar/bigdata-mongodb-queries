// Archivo: src/setup_data.js
// Script de configuración inicial y carga de datos.

// 1. Uso de la base de datos
// Se conecta a la base de datos 'medicamentos_db'. Si no existe, la crea.
use medicamentos_db;

// 2. Creación de la colección (si no existe)
// La colección 'medicamentos' se crea automáticamente al insertar el primer documento.
// Este paso es informativo.

// 3. Carga de datos (Asumiendo que el archivo CSV se ha pre-procesado a JSON)
// Para cargar el archivo CSV original ('Tasa_de_Cambio_Representativa_del__Mercado_-Historico.csv')
// se requeriría un proceso de ETL o el uso de 'mongoimport'.
// Dado que el caso de uso se centra en 'Código Único de Medicamentos Vigentes',
// y el archivo CSV adjunto es de 'Tasa de Cambio', se asume que el dataset de medicamentos
// fue cargado previamente por el usuario.

// --- INSTRUCCIONES PARA CARGA DE DATOS (Para el usuario) ---
// Si el usuario necesita cargar el dataset de medicamentos, debe usar 'mongoimport'.
// Ejemplo (asumiendo que el archivo JSON del dataset de medicamentos se llama 'medicamentos.json'):
// mongoimport --db medicamentos_db --collection medicamentos --file /ruta/al/medicamentos.json --jsonArray

// 4. Creación de índices (Buena práctica para optimizar las consultas)
// Índice para búsquedas por titular (usado en filter_queries.js y aggregation_queries.js)
db.medicamentos.createIndex({ "titular": 1 });

// Índice para búsquedas por estado de registro (usado en aggregation_queries.js)
db.medicamentos.createIndex({ "estadoregistro": 1 });

// Índice para búsquedas por cantidad (usado en filter_queries.js y aggregation_queries.js)
db.medicamentos.createIndex({ "cantidad": 1 });

// Índice compuesto para búsquedas por vía de administración y cantidad (usado en aggregation_queries.js)
db.medicamentos.createIndex({ "via_administracion": 1, "cantidad": 1 });

print("Configuración inicial y creación de índices completada.");
