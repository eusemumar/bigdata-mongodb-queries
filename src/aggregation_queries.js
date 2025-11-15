// Archivo: src/aggregation_queries.js
// Consultas de Agregación (Aggregation Pipeline) para la colección 'medicamentos' en MongoDB.

// 1. CONTAR - Medicamentos por Vía de Administración (Top 10)
db.medicamentos.aggregate([
    {
        $group: {
            _id: "$via_administracion", // Corregido a via_administracion según el modelo de datos
            total: { $sum: 1 }
        }
    },
    {
        $sort: { total: -1 }
    },
    {
        $limit: 10
    }
]);

// 2. CONTAR - Medicamentos por Estado de Registro
db.medicamentos.aggregate([
    {
        $group: {
            _id: "$estadoregistro",
            cantidad: { $sum: 1 }
        }
    },
    {
        $sort: { cantidad: -1 }
    }
]);

// 3. SUMAR - Total de Productos Vigentes por Laboratorio (Top 10)
db.medicamentos.aggregate([
    {
        $match: { "estadoregistro": "Vigente" }
    },
    {
        $group: {
            _id: "$titular",
            totalProductos: { $sum: 1 }
        }
    },
    {
        $sort: { totalProductos: -1 }
    },
    {
        $limit: 10
    }
]);

// 4. PROMEDIAR - Concentración Promedio por Vía de Administración (Top 10)
// Se asume que el campo 'cantidad' es numérico y representa la concentración.
db.medicamentos.aggregate([
    {
        // Filtra documentos donde 'cantidad' es un número para evitar errores en $avg
        $match: { "cantidad": { $type: "number" } }
    },
    {
        $group: {
            _id: "$via_administracion", // Corregido a via_administracion según el modelo de datos
            promedioConcentracion: { $avg: "$cantidad" },
            totalMedicamentos: { $sum: 1 }
        }
    },
    {
        $sort: { promedioConcentracion: -1 }
    },
    {
        $limit: 10
    }
]);
