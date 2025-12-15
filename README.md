# API Libro de Clases (Express)

API RESTful simple para gestionar un libro de clases: crear alumnos, asignarles notas y calcular su promedio. 

Proyecto desarrollado para la tarea **“Mi primera API con Express.js”** del **Instituto Profesional IPG**.

---

## Características

- CRUD de alumnos (crear, leer, actualizar y eliminar).
- Cálculo de promedio de notas por alumno.
- Validación básica de datos (notas numéricas entre 1 y 7, nombre obligatorio).
- Respuestas en formato **JSON**.
- Implementado con **Node.js** y **Express**.

---

## Tecnologías utilizadas

- Node.js
- Express
- Nodemon (opcional, para desarrollo)

---

## Requisitos previos

1. **Node.js y npm**  
   Verifica que estén instalados:

   ```bash
   node -v
   npm -v
   ```

   Si no los tienes, puedes descargarlos desde: https://nodejs.org

2. **Editor de código**  
   Cualquier editor sirve (por ejemplo, Visual Studio Code) mientras tengas acceso a una terminal para instalar dependencias y ejecutar el servidor.

---

## Instalación

1. Clona o descarga este repositorio y ubícate en la carpeta del proyecto:

   ```bash
   cd libro-clases-api
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

---

## Ejecución del servidor

### Modo normal

```bash
npm start
```

El servidor escuchará en el **puerto 3000** por defecto (puedes cambiarlo con la variable de entorno `PORT`).

### Modo desarrollo (con Nodemon)

Si instalaste Nodemon como dependencia de desarrollo:

```bash
npm install -D nodemon
npm run dev
```

Esto reiniciará el servidor automáticamente cuando modifiques los archivos.

---

## Estructura del proyecto

| Archivo      | Descripción                                                                 |
|-------------|-----------------------------------------------------------------------------|
| `index.js`  | Punto de entrada del servidor. Configura Express, JSON y arranca el server.|
| `routes.js` | Define las rutas y métodos HTTP (GET, POST, PUT, DELETE) para los alumnos.  |
| `data.js`   | Arreglo en memoria con los alumnos y sus notas (sin base de datos).        |
| `package.json` | Dependencias y scripts de npm (Express y Nodemon para desarrollo).      |
| `README.md` | Documentación del proyecto.                                                |

---

## Endpoints disponibles

**Prefijo base:** `/students`  
Todas las respuestas se devuelven en formato **JSON**.

| Método | Ruta                     | Descripción                                                 |
|--------|--------------------------|-------------------------------------------------------------|
| GET    | `/students`              | Lista todos los alumnos con sus notas y promedio.          |
| GET    | `/students/:id`          | Devuelve un alumno específico por `id`.                    |
| GET    | `/students/:id/promedio` | Devuelve solo el promedio de notas de un alumno.           |
| POST   | `/students`              | Crea un nuevo alumno (requiere nombre y array de notas).   |
| PUT    | `/students/:id`          | Actualiza nombre y/o notas de un alumno existente.         |
| DELETE | `/students/:id`          | Elimina un alumno por `id`.                                |

---

## Ejemplos de uso con curl

Los ejemplos asumen que el servidor corre en: `http://localhost:3000`.

### Listar todos los alumnos

```bash
curl -X GET http://localhost:3000/students
```

Respuesta ejemplo:

```json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "notas": [6.5, 5.0, 4.0],
    "promedio": 5.17
  },
  {
    "id": 2,
    "nombre": "María Gómez",
    "notas": [7.0, 6.5, 6.0],
    "promedio": 6.5
  }
]
```

### Obtener un alumno por ID

```bash
curl -X GET http://localhost:3000/students/1
```

Respuesta ejemplo:

```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "notas": [6.5, 5.0, 4.0],
  "promedio": 5.17
}
```

Si el ID no existe:

```json
{
  "error": "Alumno no encontrado"
}
```

### Crear un alumno

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Carlos Soto", "notas": [5, 6.2, 4.8]}'
```

Respuesta ejemplo (`201 Created`):

```json
{
  "id": 3,
  "nombre": "Carlos Soto",
  "notas": [5, 6.2, 4.8]
}
```

Si faltan datos o las notas no son válidas:

```json
{
  "error": "Faltan campos obligatorios: nombre y un array de notas"
}
```

### Actualizar un alumno

```bash
curl -X PUT http://localhost:3000/students/3 \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Carlos Gómez", "notas": [6.0, 5.5, 7.0]}'
```

Respuesta ejemplo:

```json
{
  "id": 3,
  "nombre": "Carlos Gómez",
  "notas": [6.0, 5.5, 7.0]
}
```

### Eliminar un alumno

```bash
curl -X DELETE http://localhost:3000/students/3
```

Respuesta ejemplo:

```json
{
  "message": "Alumno eliminado",
  "alumno": {
    "id": 3,
    "nombre": "Carlos Gómez",
    "notas": [6.0, 5.5, 7.0]
  }
}
```

---

## Consideraciones y posibles mejoras

- **Persistencia de datos**: actualmente los datos se guardan en memoria (`data.js`). Al reiniciar el servidor se pierden. Una mejora natural sería integrar una base de datos (por ejemplo, MongoDB o PostgreSQL).
- **Más validaciones**: se valida que las notas estén entre 1 y 7 y que exista un nombre. Se pueden agregar límites de cantidad de notas, rangos de fechas, asignaturas, etc.
- **Documentación interactiva**: integrar herramientas como Swagger (OpenAPI) para documentar y probar la API desde el navegador.

---
## Cómo probar la API

### 1. Usando Postman

1. Asegúrate de que el servidor esté corriendo en `http://localhost:3000`.
2. Crea una nueva colección en Postman (opcional) y agrega las siguientes solicitudes:
   - **GET** `http://localhost:3000/students` → lista todos los alumnos.
   - **GET** `http://localhost:3000/students/1` → obtiene un alumno por id.
   - **POST** `http://localhost:3000/students` → cuerpo en formato **JSON**:

     ```json
     {
       "nombre": "Alumno de prueba",
       "notas": [5.5, 6.0, 4.8]
     }
     ```

   - **PUT** `http://localhost:3000/students/1` → cuerpo en **JSON** para actualizar nombre y/o notas.
   - **DELETE** `http://localhost:3000/students/1` → elimina el alumno con ese id.

3. En las peticiones **POST** y **PUT** recuerda seleccionar **Body → raw → JSON** y enviar el `Content-Type: application/json`.

### 2. Usando el navegador web

Para las solicitudes **GET**, puedes probar directamente desde el navegador escribiendo la URL en la barra de direcciones:

- `http://localhost:3000/students` → verás el listado completo en formato JSON.
- `http://localhost:3000/students/1` → verás el detalle del alumno con id 1.
- `http://localhost:3000/students/1/promedio` → verás solo el promedio de notas del alumno.

Para **POST**, **PUT** y **DELETE** necesitas usar herramientas como Postman, curl u otro cliente HTTP, ya que el navegador solo ejecuta GET por defecto.

---

## Autor

Proyecto desarrollado por **Jose Ignacio Correa**.

