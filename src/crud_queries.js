// Archivo: src/crud_queries.js
// Consultas CRUD básicas para la colección 'medicamentos' en MongoDB.

// 1. Inserción (Create)
// Inserta un documento de prueba.
// Nota: Asegúrate de que la base de datos 'medicamentos_db' y la colección 'medicamentos' existan.
db.medicamentos.insertOne({
    "producto": "Nuevo Medicamento de Prueba",
    "principioactivo": "Paracetamol",
    "titular": "LABORATORIO DE PRUEBA S.A.",
    "cantidad": 500,
    "unidad_medida": "mg",
    "estadoregistro": "Vigente",
    "fechavencimiento": new Date("2025-12-31T00:00:00Z"),
    "expediente": "TEST001" // Campo de referencia para las operaciones
});

// 2. Selección (Read)
// Busca el documento de prueba insertado.
db.medicamentos.find({ "expediente": "TEST001" });

// 3. Actualización (Update)
// Actualiza el estado de registro y la fecha de vencimiento del documento de prueba.
db.medicamentos.updateOne(
    { "expediente": "TEST001" },
    {
        $set: {
            "estadoregistro": "No Vigente",
            "fechavencimiento": new Date("2025-12-31T00:00:00Z")
        }
    }
);

// 4. Eliminación (Delete)
// Elimina el documento de prueba.
db.medicamentos.deleteOne({ "expediente": "TEST001" });

// 5. Selección (Read All - Ejemplo)
// Muestra los primeros 10 documentos de la colección.
db.medicamentos.find().limit(10);
