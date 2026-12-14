# Proyecto 5: NoSQL — API de películas

Servidor Express conectado a MongoDB con Mongoose. La base local se llama `prometeo_movies`. No hace falta usuario ni contraseña: la URI es `mongodb://localhost:27017/prometeo_movies`.

## Cómo ejecutarlo

Hace falta Node.js 20.19.0 o superior, MongoDB en marcha en el puerto 27017, y las dependencias de este proyecto: Express 5.3.0 y Mongoose 9.13.4. Mongoose 9 pide esa versión de Node.

Desde esta carpeta:

```text
npm ci
node seeds/movies.seed.js
node seeds/cinemas.seed.js
npm start
```

El servidor escucha solo en `http://127.0.0.1:3000`.

La semilla de películas deja estas seis, y solo estas:

| Título | Director | Año | Género |
|---|---|---|---|
| The Matrix | Hermanas Wachowski | 1999 | Acción |
| The Matrix Reloaded | Hermanas Wachowski | 2003 | Acción |
| Buscando a Nemo | Andrew Stanton | 2003 | Animación |
| Buscando a Dory | Andrew Stanton | 2016 | Animación |
| Interestelar | Christopher Nolan | 2014 | Ciencia ficción |
| 50 primeras citas | Peter Segal | 2004 | Comedia romántica |

La semilla de cines deja dos documentos: Cine Avenida (Madrid) emite The Matrix e Interestelar; Cine Bahía (Valencia) emite Buscando a Nemo y Buscando a Dory. Esos cines no tienen endpoints. Viven en la colección `cinemas`.

Si vuelves a lanzar una semilla, vacía solo su colección y la carga de nuevo.

## Rutas

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/movies` | Todas las películas |
| GET | `/movies/id/:id` | Una película por su `_id` |
| GET | `/movies/title/:title` | Coincidencia exacta del título |
| GET | `/movies/genre/:genre` | Películas de ese género |
| GET | `/movies/year/:year` | Estrenadas después de ese año |
| POST | `/movies/create` | Crea una película. El cuerpo lleva `title`, `director`, `genre` y, si quieres, `year` |
| PUT | `/movies/edit/:id` | Modifica la película. La respuesta es la versión anterior |
| DELETE | `/movies/:id` | Elimina la película |

Un id con forma válida que no existe responde 404 y el texto `No movie found by this id`. Un id mal formado responde 400 y `El id no es válido`. Una ruta desconocida responde 404 y `Route not found`. Un año vacío, no numérico o no finito responde 400. Un cuerpo ausente o un JSON inválido en POST o PUT también responde 400. Un error imprevisto responde 500 y el texto `Unexpected error`, sin el detalle interno.

El filtro de año usa «mayor que». Con estas seis películas, `/movies/year/2010` devuelve Interestelar y Buscando a Dory. Ninguna es de 2010.

## Captura para el enunciado

Ni Postman ni Insomnia están instalados en este equipo. Cuando abras uno de los dos, con el servidor ya arrancado, haz estas llamadas en este orden y guarda una imagen en `capturas/llamadas-api.png`. En las que llevan cuerpo, la cabecera es `Content-Type: application/json`.

1. `GET http://127.0.0.1:3000/movies` — 200 y las seis películas.
2. `GET http://127.0.0.1:3000/movies/title/Interestelar` — 200, Christopher Nolan, 2014.
3. `GET http://127.0.0.1:3000/movies/genre/Acción` — The Matrix y The Matrix Reloaded.
4. `GET http://127.0.0.1:3000/movies/year/2010` — Interestelar y Buscando a Dory.
5. `GET http://127.0.0.1:3000/movies/id/` seguido de un `_id` copiado del paso 1 — 200 y esa película.
6. `POST http://127.0.0.1:3000/movies/create` con `{ "title": "Película de prueba", "director": "Dirección de prueba", "year": 2020, "genre": "Documental" }` — 201.
7. `PUT http://127.0.0.1:3000/movies/edit/` y el `_id` del paso 6, con el mismo cuerpo pero `"year": 2021` y `"genre": "Ensayo"` — 200 y el documento anterior: año 2020 y género Documental.
8. `DELETE http://127.0.0.1:3000/movies/` y ese mismo `_id` — 200 y `Movie deleted`.
9. `GET` de ese `_id` — 404 y `No movie found by this id`.

Después ejecuta otra vez `node seeds/movies.seed.js` para dejar las seis películas.

## Identificadores

El enunciado no numera los apartados. En el código, A2–A8 son el arranque del temario (modelo, semilla y lecturas) y E1–E7 son el directorio de rutas, el alta, la modificación, el borrado, los errores y la colección de cines.

## Declaración de uso de IA

Para preparar esta API me he apoyado en un asistente de IA en Cursor. He revisado el código y lo he comprobado contra MongoDB en local.
