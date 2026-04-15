// Crear base de datos
db = db.getSiblingDB('ProConnect_db');


// Coleccin usuarios
db.usuarios.insertMany([
{
_id: 1,
nombre: "Sara Nieto",
correo: "sara@email.com",
titulo: "Backend Developer",
ubicacion: "Colombia"
},
{
_id: 2,
nombre: "Carlos Perez",
correo: "carlos@email.com",
titulo: "Frontend Developer",
ubicacion: "México"
}
])


// Coleccion perfiles (1:1 con usuarios)
db.perfiles.insertMany([
{
usuario_id: 1,
descripcion: "Desarrolladora backend especializada en MongoDB"
},
{
usuario_id: 2,
descripcion: "Frontend con experiencia en React"
}
])


// Coleccion experiencias
db.experiencias.insertMany([
{
usuario_id: 1,
empresa: "TechSoft",
cargo: "Backend Developer"
}
])


// Coleccion educacion
db.educacion.insertMany([
{
usuario_id: 1,
institucion: "Universidad Nacional",
titulo: "Ingeniería de Sistemas"
}
])


// Coleccion habilidades
db.habilidades.insertMany([
{ _id: 1, nombre: "MongoDB" },
{ _id: 2, nombre: "JavaScript" },
{ _id: 3, nombre: "React" }
])


// Coleccion usuarios_habilidades (N:M)
db.usuarios_habilidades.insertMany([
{
usuario_id: 1,
habilidad_id: 1
},
{
usuario_id: 2,
habilidad_id: 3
}
])


// Coleccion publicaciones
db.publicaciones.insertMany([
{
_id: 1,
usuario_id: 1,
contenido: "Aprendiendo MongoDB",
fecha: new Date()
}
])


// Coleccion comentarios
db.comentarios.insertMany([
{
publicacion_id: 1,
usuario_id: 2,
contenido: "Buen trabajo"
}
])


// Coleccion reacciones
db.reacciones.insertMany([
{
publicacion_id: 1,
usuario_id: 2,
tipo: "like"
}
])


// Coleccion conexiones
db.conexiones.insertMany([
{
usuario1_id: 1,
usuario2_id: 2,
estado: "aceptada"
}
])


// Coleccion empresas
db.empresas.insertMany([
{
_id: 1,
nombre: "TechSoft",
pais: "Colombia"
}
])


// Coleccion empleos
db.empleos.insertMany([
{
_id: 1,
empresa_id: 1,
cargo: "Backend Developer"
}
])


// Coleccion postulaciones
db.postulaciones.insertMany([
{
usuario_id: 1,
empleo_id: 1,
estado: "en revisión"
}
])


// Coleccion conversaciones
db.conversaciones.insertMany([
{
_id: 1,
tema: "Proyecto MongoDB"
}
])


// Colección mensajes
db.mensajes.insertMany([
{
conversacion_id: 1,
usuario_id: 2,
contenido: "Hola, revisa el proyecto"
}
])


// Colección certificaciones
db.certificaciones.insertMany([
{
usuario_id: 1,
nombre: "MongoDB Fundamentals"
}
])


print("Base de datos creada correctamente")