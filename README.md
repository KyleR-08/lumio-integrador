# Lumio App Final - Galería Cloud Segura

Proyecto Integrador final. Programación Web, UIDE.

Integrantes: Kyle Reinoso, Ariel Esparza y Alejandro Zambrano.

**Manual técnico:** [docs/Manual_Tecnico_Lumio.pdf](docs/Manual_Tecnico_Lumio.pdf)

Lumio es una galería de imágenes con frontend en React y Tailwind (Vite) publicado en Amazon S3, y una API FastAPI con SQLite que corre en una instancia EC2. Las imágenes se guardan en el bucket `lumio-imagenes-uide`.

## Roles

| Rol | Qué puede hacer | Equivalente IAM |
|---|---|---|
| Usuario | Explorar, registrar sus imágenes, guardar imágenes de otros (Guardados en el perfil), editar su perfil. Es el rol de quien se registra desde el login. | |
| Editor | Lo del Usuario, más gestionar categorías y modificar o eliminar cualquier imagen. | S3-Admin |
| Administrador | Lo del Editor, más gestionar usuarios (rol, estado, contraseña, eliminar) y ver la auditoría. | IAM-Admin |
| Auditor | Explorar y ver la auditoría. Solo lectura, no sube imágenes. | Audit-Admin |

Los permisos se validan en el servidor (`backend/permisos.py`), no solo en el frontend.

## Estructura

- backend/: API FastAPI. `routers/` (usuarios, categorías, imágenes, guardados, auditoría), `auth.py` (hash scrypt, token, bloqueo por intentos), `permisos.py` (roles), `storage.py` (S3), `auditoria.py`.
- frontend/src: atomic design
  - atomos, moleculas, organismos, paginas
  - roles.js: enlaces y página inicial por rol
  - api.js: dirección de la API y función pedir (agrega el token)
- pruebas/: pruebas automáticas de roles (25) y controles de seguridad (31) y de la Fase 4 de Seguridad (11).

## Clonar el repositorio

```
git clone https://github.com/KyleR-08/lumio-integrador
cd lumio-integrador
```

## Correr el backend

Copiar `.env` a `backend/.env` (no se sube a GitHub). Desde la carpeta backend:

```
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

En el primer arranque crea el usuario `admin@lumio.app`. Su contraseña inicial sale de la variable `LUMIO_ADMIN_CLAVE`; si está vacía, se genera una al azar y se muestra una sola vez en la terminal. Cámbiala desde el panel de usuarios.

## Correr el frontend

Desde la carpeta frontend:

```
npm install
npm run dev
```

Abrir http://localhost:5173. La dirección de la API está en `src/api.js`.

## Pruebas

Desde la carpeta backend, con el entorno virtual activo:

```
python ../pruebas/prueba_roles.py
python ../pruebas/prueba_seguridad.py
python ../pruebas/prueba_fase4.py
```

Usan una base temporal y no llaman a S3.

## Publicar el frontend en S3

1. En frontend ejecutar `npm run build`. Se crea `dist`.
2. En el bucket `lumio-galeria-uide` subir `index.html` y la carpeta `assets` de `dist`, reemplazando los anteriores.
3. Static website hosting con `index.html` como documento de índice.

Solo se publica `dist` (HTML, CSS y JS ya compilados); `src` y `node_modules` no se suben.

## Funcionalidades

- Galería con filtro por categoría y buscador por título (espera 400 ms al escribir).
- Registro de imágenes validado (JPG, PNG o WEBP, máximo 10 MB; el servidor revisa los bytes reales del archivo).
- Detalle con imágenes relacionadas.
- Guardados estilo Pinterest: botón de marcador en cada imagen y en el detalle; el perfil tiene las pestañas "Mis publicaciones" y "Guardados". El Auditor no guarda (solo lectura).
- Paneles por rol: usuarios, contenido y auditoría.
- Estados de carga, error y vacío en galería y tablas.
- Mostrar u ocultar contraseña.
