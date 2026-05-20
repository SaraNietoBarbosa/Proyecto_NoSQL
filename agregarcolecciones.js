db = db.getSiblingDB('ProConnect_db');


// USUARIOS
db.usuarios.insertMany([
{ _id:3, nombre:"Ana Torres", correo:"ana@email.com", titulo:"Data Analyst", edad:24, fecha_registro:ISODate("2024-01-10") },
{ _id:4, nombre:"Luis Vega", correo:"luis@email.com", titulo:"DevOps Engineer", edad:29, fecha_registro:ISODate("2023-11-02") },
{ _id:5, nombre:"Maria Lopez", correo:"maria@email.com", titulo:"QA Tester", edad:26, fecha_registro:ISODate("2024-02-18") },
{ _id:6, nombre:"Pedro Ruiz", correo:"pedro@email.com", titulo:"Backend Developer", edad:30, fecha_registro:ISODate("2023-10-09") },
{ _id:7, nombre:"Laura Diaz", correo:"laura@email.com", titulo:"UX Designer", edad:27, fecha_registro:ISODate("2024-03-01") },
{ _id:8, nombre:"Jorge Mora", correo:"jorge@email.com", titulo:"Mobile Developer", edad:28, fecha_registro:ISODate("2023-09-21") },
{ _id:9, nombre:"Camila Soto", correo:"camila@email.com", titulo:"Cloud Engineer", edad:25, fecha_registro:ISODate("2024-01-30") },
{ _id:10, nombre:"Andres Pardo", correo:"andres@email.com", titulo:"Security Analyst", edad:32, fecha_registro:ISODate("2023-08-14") }
])


// PERFILES
db.perfiles.insertMany([
{ usuario_id:3, descripcion:"Analista de datos", seguidores:120, fecha_actualizacion:ISODate("2024-02-01") },
{ usuario_id:4, descripcion:"Especialista DevOps", seguidores:95, fecha_actualizacion:ISODate("2024-02-15") },
{ usuario_id:5, descripcion:"Tester QA", seguidores:60, fecha_actualizacion:ISODate("2024-03-10") },
{ usuario_id:6, descripcion:"Backend Java", seguidores:140, fecha_actualizacion:ISODate("2024-01-22") },
{ usuario_id:7, descripcion:"Diseñadora UX", seguidores:210, fecha_actualizacion:ISODate("2024-02-27") },
{ usuario_id:8, descripcion:"Mobile apps", seguidores:75, fecha_actualizacion:ISODate("2024-03-05") },
{ usuario_id:9, descripcion:"Cloud infra", seguidores:88, fecha_actualizacion:ISODate("2024-01-18") },
{ usuario_id:10, descripcion:"Cybersecurity", seguidores:160, fecha_actualizacion:ISODate("2024-02-11") }
])


// EXPERIENCIAS
db.experiencias.insertMany([
{ usuario_id:3, empresa:"IBM", cargo:"Analyst", anios:2, fecha_inicio:ISODate("2022-01-01") },
{ usuario_id:4, empresa:"Oracle", cargo:"DevOps", anios:3, fecha_inicio:ISODate("2021-03-01") },
{ usuario_id:5, empresa:"HP", cargo:"QA Tester", anios:1, fecha_inicio:ISODate("2023-01-01") },
{ usuario_id:6, empresa:"Google", cargo:"Backend", anios:4, fecha_inicio:ISODate("2020-01-01") },
{ usuario_id:7, empresa:"Adobe", cargo:"UX", anios:2, fecha_inicio:ISODate("2022-05-01") },
{ usuario_id:8, empresa:"Meta", cargo:"Mobile Dev", anios:3, fecha_inicio:ISODate("2021-06-01") },
{ usuario_id:9, empresa:"AWS", cargo:"Cloud", anios:2, fecha_inicio:ISODate("2022-02-01") },
{ usuario_id:10, empresa:"Cisco", cargo:"Security", anios:5, fecha_inicio:ISODate("2019-01-01") }
])


// PUBLICACIONES
db.publicaciones.insertMany([
{ _id:2, usuario_id:3, contenido:"Data tips", likes:20, fecha:ISODate("2024-03-01") },
{ _id:3, usuario_id:4, contenido:"Docker tutorial", likes:35, fecha:ISODate("2024-02-15") },
{ _id:4, usuario_id:5, contenido:"Testing tools", likes:12, fecha:ISODate("2024-03-03") },
{ _id:5, usuario_id:6, contenido:"API design", likes:44, fecha:ISODate("2024-01-29") },
{ _id:6, usuario_id:7, contenido:"UX trends", likes:50, fecha:ISODate("2024-02-20") },
{ _id:7, usuario_id:8, contenido:"Flutter tips", likes:18, fecha:ISODate("2024-02-10") },
{ _id:8, usuario_id:9, contenido:"Cloud costs", likes:27, fecha:ISODate("2024-03-05") },
{ _id:9, usuario_id:10, contenido:"Security basics", likes:40, fecha:ISODate("2024-02-01") }
])


// COMENTARIOS
db.comentarios.insertMany([
{ publicacion_id:2, usuario_id:3, texto:"Muy útil", fecha:ISODate("2024-03-01") },
{ publicacion_id:3, usuario_id:4, texto:"Excelente", fecha:ISODate("2024-03-02") },
{ publicacion_id:4, usuario_id:5, texto:"Gracias", fecha:ISODate("2024-03-03") },
{ publicacion_id:5, usuario_id:6, texto:"Interesante", fecha:ISODate("2024-03-04") },
{ publicacion_id:6, usuario_id:7, texto:"Buen aporte", fecha:ISODate("2024-03-05") },
{ publicacion_id:7, usuario_id:8, texto:"Muy claro", fecha:ISODate("2024-03-06") },
{ publicacion_id:8, usuario_id:9, texto:"Nice", fecha:ISODate("2024-03-07") },
{ publicacion_id:9, usuario_id:10, texto:"Perfecto", fecha:ISODate("2024-03-08") }
])


// EMPRESAS
db.empresas.insertMany([

{ _id:2, nombre:"Microsoft", empleados:180000, fundacion:ISODate("1975-04-04") },
{ _id:3, nombre:"Amazon", empleados:1500000, fundacion:ISODate("1994-07-05") },
{ _id:4, nombre:"Meta", empleados:80000, fundacion:ISODate("2004-02-04") },
{ _id:5, nombre:"Apple", empleados:160000, fundacion:ISODate("1976-04-01") },
{ _id:6, nombre:"Oracle", empleados:140000, fundacion:ISODate("1977-06-16") },
{ _id:7, nombre:"IBM", empleados:280000, fundacion:ISODate("1911-06-16") },
{ _id:8, nombre:"Cisco", empleados:83000, fundacion:ISODate("1984-12-10") }
])


// MENSAJES
db.mensajes.insertMany([
{ conversacion_id:1, usuario_id:3, texto:"Hola", fecha:ISODate("2024-02-01") },
{ conversacion_id:1, usuario_id:4, texto:"¿Cómo vas?", fecha:ISODate("2024-02-02") },
{ conversacion_id:1, usuario_id:5, texto:"Bien", fecha:ISODate("2024-02-03") },
{ conversacion_id:1, usuario_id:6, texto:"Genial", fecha:ISODate("2024-02-04") },
{ conversacion_id:1, usuario_id:7, texto:"Seguimos", fecha:ISODate("2024-02-05") },
{ conversacion_id:1, usuario_id:8, texto:"Listo", fecha:ISODate("2024-02-06") },
{ conversacion_id:1, usuario_id:9, texto:"Perfecto", fecha:ISODate("2024-02-07") },
{ conversacion_id:1, usuario_id:10, texto:"Ok", fecha:ISODate("2024-02-08") }
])


print("Documentos adicionales insertados correctamente")

//Agregar relacion embebida

db.publicaciones.insertOne({

_id: 10,
usuario_id: 3,
contenido: "Hola mundo",
likes: 55,
fecha: ISODate("2024-03-15"),

comentarios: [

{
usuario_id: 4,
texto: "Que buena publicacion",
fecha: ISODate("2024-03-16")
},

{
usuario_id: 5,
texto: "Gracias",
fecha: ISODate("2024-03-17")
},

{
usuario_id: 6,
texto: "Buen contenido",
fecha: ISODate("2024-03-18")
}

]

})

db.publicaciones.aggregate([

{
$unwind: "$comentarios"
},

{
$match: {
likes: { $gt: 20 }
}
},

{
$project: {
contenido: 1,
likes: 1,
"comentarios.texto": 1,
_id: 0
}
},

{
$sort: {
likes: -1
}
},

{
$limit: 5
}

])

// Indices


//indice en correo de usuarios
db.usuarios.createIndex({
correo: 1
})

//indice en usuario_id de publicaciones
db.publicaciones.createIndex({
usuario_id: 1
})

//indice en likes de publicaciones
db.publicaciones.createIndex({
likes: -1
})  

//nos