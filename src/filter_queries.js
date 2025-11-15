// Archivo: src/filter_queries.js
// Consultas con filtros y operadores para la colección 'medicamentos' en MongoDB.

// 1. Filtro por titular (Laboratorio)
// Busca los primeros 5 medicamentos cuyo titular sea "TECNOQUIMICAS S.A.".
db.medicamentos.find({
    "titular": "TECNOQUIMICAS S.A."
}).limit(5);

// 2. Filtro por Concentración Exacta
// Busca los primeros 5 medicamentos con una concentración de 500mg.
db.medicamentos.find({
    "cantidad": 500
}).limit(5);

// 3. Operador $gte y $lte (Rango)
// Busca medicamentos cuya concentración (cantidad) se encuentre en el rango de 100mg a 500mg.
db.medicamentos.find({
    "cantidad": { $gte: 100, $lte: 500 }
}).limit(5);

// 4. Operador $regex (Patrón)
// Busca los primeros 5 productos cuyo nombre (producto) contenga la palabra "DOLEX", ignorando mayúsculas y minúsculas.
db.medicamentos.find({
    "producto": { $regex: /DOLEX/i }
}).limit(5);

// 5. Operador $ne (Diferente de)
// Busca los primeros 5 medicamentos cuya forma farmacéutica no sea "TABLETA".
db.medicamentos.find({
    "forma_farmaceutica": { $ne: "TABLETA" }
}).limit(5);
