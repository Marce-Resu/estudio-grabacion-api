---

### ¿Por qué se separa en `app.js` y `server.js`?
* **`app.js`**: Únicamente configura la app de Express, carga middlewares y registra las rutas. No levanta ningún puerto. Esto permite importar `app` fácilmente en el futuro si se hacen **testings automatizados** (como Jest o Supertest) sin abrir puertos de red reales.
* **`server.js`**: Importa `app`, lee las variables de entorno de `.env` y ejecuta `app.listen()`. Es el punto de entrada principal para iniciar la aplicación.