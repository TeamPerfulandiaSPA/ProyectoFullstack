# Perfulandia SPA – Fullstack (React + Spring Boot + SQLite)

Tienda de perfumes con catálogo, carrito, contacto y panel de administración (CRUD) protegido por login con roles.

| Parte | Tecnologías |
| --- | --- |
| Frontend (raíz del repo) | React 19, React-Router 6, React-Bootstrap, Axios, Context API (`useReducer`), Jest + Testing Library |
| Backend (`perfulandia-backend/`) | Spring Boot 3.3, Maven, Spring Data JPA, SQLite, Lombok, BCrypt |

## Cómo ejecutar

**1. Backend** (puerto 8080)

Abrir la carpeta `perfulandia-backend` en VS Code y ejecutar `PerfulandiaApiApplication` (Run ▶), o con Maven:

```
cd perfulandia-backend
mvn spring-boot:run
```

La primera vez se crea el archivo `perfulandia.db` (SQLite) con 6 perfumes y 2 usuarios de prueba.

**2. Frontend** (puerto 3000)

```
npm install
npm start
```

## Usuarios de prueba

| Rol | Correo | Contraseña | Puede |
| --- | --- | --- | --- |
| ADMIN | admin@perfulandia.cl | Admin123! | Todo, incluido el panel Admin (crear, editar, eliminar perfumes) |
| CLIENTE | cliente@perfulandia.cl | Cliente123! | Navegar, carrito y contacto; no entra al panel Admin |

## Seguridad

- Las contraseñas se guardan con **BCrypt** (hash irreversible).
- `POST /api/auth/login` valida email y contraseña y devuelve un **token** (UUID) que vence en 8 horas.
- React guarda el token en `localStorage` y en el `AuthContext`; un **interceptor de Axios** lo envía en cada petición (`Authorization: Bearer <token>`).
- En Spring, el `AuthInterceptor` revisa cada petición a `/api/**`:
  - `GET /api/perfumes/**` es público (catálogo).
  - `POST`, `PUT` y `DELETE` sobre perfumes exigen token (**401** si falta o venció) y rol ADMIN (**403** si no lo tiene).
- En React, `ProtectedRoute` redirige a `/login` si no hay sesión y muestra "Acceso denegado" si el rol no corresponde.
- `POST /api/auth/logout` borra el token en la base de datos.

## Endpoints

| Método | Ruta | Acceso |
| --- | --- | --- |
| POST | /api/auth/login | Público |
| GET | /api/auth/me | Con sesión |
| POST | /api/auth/logout | Con sesión |
| GET | /api/perfumes | Público |
| GET | /api/perfumes/{id} | Público |
| POST | /api/perfumes | ADMIN |
| PUT | /api/perfumes/{id} | ADMIN |
| DELETE | /api/perfumes/{id} | ADMIN |

## Tests

```
npm test               # modo interactivo (watch)
npm run test:ci        # corre todos una vez y los lista (42 tests)
npm run test:coverage  # tests + cobertura
```

## Estructura

```
├── public/                    imágenes y JSON de destacados
├── src/
│   ├── components/            Header, MenuPrincipal, ProductCard, ProtectedRoute...
│   ├── context/               CartContext (carrito) y AuthContext + authReducer (sesión)
│   ├── pages/                 Home, Productos, Carrito, Contacto, LoginPage, AdminPerfumes, PerfumeForm
│   ├── services/              axiosClient (interceptores), AuthService, PerfumeService
│   └── utils/
└── perfulandia-backend/
    └── src/main/java/com/perfulandia/api/
        ├── config/            CORS + registro del interceptor, BCrypt, datos iniciales
        ├── controller/        PerfumeController, AuthController
        ├── dto/               LoginRequest, LoginResponse, ErrorResponse
        ├── exception/         GlobalExceptionHandler
        ├── model/             Perfume, Usuario, enums/Rol (entidades JPA con Lombok)
        ├── repository/        PerfumeRepository, UsuarioRepository
        ├── security/          AuthInterceptor (401 / 403)
        └── service/           PerfumeService, AuthService
```
