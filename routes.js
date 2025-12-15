/*
 * Definición de rutas (routes.js)
 *
 * Contiene las rutas CRUD para gestionar alumnos y calcular sus promedios.
 */

const express = require('express');
const router = express.Router();
const students = require('./data');

function isValidNota(nota) {
  return typeof nota === 'number' && !Number.isNaN(nota) && nota >= 1 && nota <= 7;
}

// GET /students → lista todos los alumnos
router.get('/students', (req, res) => {
  const result = students.map(student => {
    const sum = student.notas.reduce((a, b) => a + b, 0);
    const avg = sum / student.notas.length;
    return {
      id: student.id,
      nombre: student.nombre,
      notas: student.notas,
      promedio: Number(avg.toFixed(2))
    };
  });
  res.json(result);
});

// GET /students/:id → obtiene un alumno por ID
router.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  const sum = student.notas.reduce((a, b) => a + b, 0);
  const avg = sum / student.notas.length;
  res.json({
    id: student.id,
    nombre: student.nombre,
    notas: student.notas,
    promedio: Number(avg.toFixed(2))
  });
});

// GET /students/:id/promedio → devuelve solo el promedio
router.get('/students/:id/promedio', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  const sum = student.notas.reduce((a, b) => a + b, 0);
  const avg = sum / student.notas.length;
  res.json({ id: student.id, promedio: Number(avg.toFixed(2)) });
});

// POST /students → crea un nuevo alumno
router.post('/students', (req, res) => {
  const { nombre, notas } = req.body;
  if (!nombre || !Array.isArray(notas) || notas.length === 0) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios: nombre y un array de notas'
    });
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'El nombre debe ser una cadena no vacía' });
  }
  if (!notas.every(isValidNota)) {
    return res.status(400).json({ error: 'Las notas deben ser números entre 1 y 7' });
  }
  const maxId = students.reduce((max, s) => (s.id > max ? s.id : max), 0);
  const newStudent = {
    id: maxId + 1,
    nombre: nombre.trim(),
    notas
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// PUT /students/:id → actualiza alumno existente
router.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  const { nombre, notas } = req.body;
  if (nombre !== undefined) {
    if (typeof nombre !== 'string' || nombre.trim() === '') {
      return res.status(400).json({ error: 'El nombre debe ser una cadena no vacía' });
    }
    student.nombre = nombre.trim();
  }
  if (notas !== undefined) {
    if (!Array.isArray(notas) || notas.length === 0 || !notas.every(isValidNota)) {
      return res.status(400).json({ error: 'Las notas deben ser un array de números entre 1 y 7' });
    }
    student.notas = notas;
  }
  res.json(student);
});

// DELETE /students/:id → elimina un alumno
router.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = students.findIndex(s => s.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  const [deletedStudent] = students.splice(index, 1);
  res.json({ message: 'Alumno eliminado', alumno: deletedStudent });
});

module.exports = router;
