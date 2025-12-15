/*
 * Archivo de datos (data.js)
 *
 * Contiene un arreglo de objetos que representan alumnos.
 * Cada alumno tiene id, nombre y un arreglo de notas.
 * Este archivo simula la base de datos en memoria.
 */

const students = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    notas: [6.5, 5.0, 4.0]
  },
  {
    id: 2,
    nombre: 'María Gómez',
    notas: [7.0, 6.5, 6.0]
  }
];

module.exports = students;
