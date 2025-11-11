# 📚 Instrucciones de Ejecución - Ecommerce Letras y Tinta

## ✅ Estado del Proyecto

He revisado tu proyecto y **todo está bien estructurado**. El proyecto tiene:

- ✅ **Backend Laravel 12** con API REST completa
- ✅ **Frontend React + TypeScript** con Vite
- ✅ **Panel de Administración** con CRUD de productos
- ✅ **Base de datos SQLite** configurada
- ✅ **Migraciones** de base de datos listas
- ✅ **CORS** configurado correctamente
- ✅ **Rutas API** funcionando

## 🔧 Configuración Inicial (Solo la primera vez)

### 1. Configurar Backend (Laravel)

```powershell
# Navegar a la carpeta del backend
cd letras-y-tinta-backend

# Crear el archivo .env (si no existe)
# Opción A: Usar el script automático
.\setup-env.ps1

# Opción B: Crear manualmente el archivo .env con este contenido:
# APP_NAME="Letras y Tinta"
# APP_ENV=local
# APP_KEY=
# APP_DEBUG=true
# APP_URL=http://localhost:8000
# DB_CONNECTION=sqlite
# (Ver setup-env.ps1 para el contenido completo)

# Instalar dependencias de PHP (si no lo has hecho)
composer install

# Generar la clave de aplicación
php artisan key:generate

# Asegurarse de que existe la base de datos SQLite
New-Item -ItemType File -Path "database/database.sqlite" -Force

# Ejecutar migraciones (crear las tablas en la base de datos)
php artisan migrate
```

### 2. Configurar Frontend (React)

```powershell
# Navegar a la carpeta del frontend
cd letras-y-tinta-ui-main

# Crear el archivo .env (si no existe)
# Opción A: Usar el script automático
.\setup-env.ps1

# Opción B: Crear manualmente el archivo .env con:
# VITE_API_URL=http://localhost:8000/api

# Instalar dependencias de Node.js (si no lo has hecho)
npm install
```

## 🚀 Cómo Ejecutar el Proyecto

Necesitas **dos terminales** abiertas:

### Terminal 1 - Backend Laravel

```bash
cd letras-y-tinta-backend
php artisan serve
```

El backend estará disponible en: **http://localhost:8000**

### Terminal 2 - Frontend React

```bash
cd letras-y-tinta-ui-main
npm run dev
```

El frontend estará disponible en: **http://localhost:8080**

## 📍 URLs Importantes

- **Frontend (Tienda):** http://localhost:8080
- **Backend API:** http://localhost:8000/api/products
- **Panel de Administración:** http://localhost:8000/admin/products

## 🎯 Funcionalidades Disponibles

### Panel de Administración

Accede a: **http://localhost:8000/admin/products**

Funcionalidades:
- ✅ Ver lista de productos
- ✅ Crear nuevos productos
- ✅ Editar productos existentes
- ✅ Eliminar productos

### Frontend (Tienda)

Accede a: **http://localhost:8080**

Funcionalidades:
- ✅ Ver catálogo de productos
- ✅ Filtrar por categoría
- ✅ Buscar productos
- ✅ Ver detalles de producto
- ✅ Agregar al carrito
- ✅ Realizar pedidos

## 📋 Estructura del Proyecto

```
proyecto ecommerces ahora si bien/
├── letras-y-tinta-backend/          # Backend Laravel
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   ├── Admin/ProductController.php    # CRUD Admin
│   │   │   └── Api/                          # API REST
│   │   └── Models/                           # Modelos Eloquent
│   ├── database/
│   │   ├── migrations/                       # Migraciones
│   │   └── database.sqlite                   # Base de datos SQLite
│   ├── resources/views/admin/                 # Vistas del panel admin
│   └── routes/
│       ├── web.php                           # Rutas web (admin)
│       └── api.php                           # Rutas API
│
└── letras-y-tinta-ui-main/                   # Frontend React
    ├── src/
    │   ├── components/                       # Componentes React
    │   ├── pages/                            # Páginas
    │   ├── services/api.ts                   # Servicio API
    │   └── contexts/                         # Contextos React
    └── .env                                  # Configuración API
```

## 🔍 Verificación de que Todo Funciona

### 1. Verificar Backend

Abre en tu navegador: http://localhost:8000/api/products

Deberías ver un JSON con los productos (puede estar vacío si no hay productos aún).

### 2. Verificar Panel Admin

Abre en tu navegador: http://localhost:8000/admin/products

Deberías ver la página del panel de administración.

### 3. Verificar Frontend

Abre en tu navegador: http://localhost:8080

Deberías ver la tienda funcionando.

## 🐛 Solución de Problemas

### Error: "No application encryption key has been specified"

```bash
cd letras-y-tinta-backend
php artisan key:generate
```

### Error: "SQLSTATE[HY000] [14] unable to open database file"

Asegúrate de que el archivo `database/database.sqlite` existe:

```bash
cd letras-y-tinta-backend
# Si no existe, créalo
New-Item -ItemType File -Path "database/database.sqlite" -Force
php artisan migrate
```

### Error: "Cannot connect to API" en el frontend

1. Verifica que el backend esté corriendo en http://localhost:8000
2. Verifica que el archivo `.env` del frontend tenga: `VITE_API_URL=http://localhost:8000/api`
3. Reinicia el servidor de desarrollo del frontend (`npm run dev`)

### Error: Puerto 8000 o 8080 ocupado

**Para cambiar el puerto del backend:**
```bash
php artisan serve --port=8001
```
Luego actualiza `VITE_API_URL` en el `.env` del frontend.

**Para cambiar el puerto del frontend:**
Edita `letras-y-tinta-ui-main/vite.config.ts` y cambia el puerto.

### Error: "Class 'App\Http\Controllers\Controller' not found"

```bash
cd letras-y-tinta-backend
composer dump-autoload
```

## 📝 Próximos Pasos Recomendados

1. **Agregar productos desde el panel admin:**
   - Ve a http://localhost:8000/admin/products
   - Haz clic en "Nuevo Producto"
   - Completa el formulario y guarda

2. **Agregar autenticación al panel admin** (opcional pero recomendado):
   - Instalar Laravel Breeze o Sanctum
   - Proteger las rutas `/admin/*`

3. **Subir imágenes reales** (opcional):
   - Implementar upload de imágenes en lugar de URLs
   - Usar Laravel Storage

## ✅ Checklist de Verificación

- [ ] Backend corriendo en http://localhost:8000
- [ ] Frontend corriendo en http://localhost:8080
- [ ] Panel admin accesible en http://localhost:8000/admin/products
- [ ] API respondiendo en http://localhost:8000/api/products
- [ ] Puedo crear productos desde el panel admin
- [ ] Los productos aparecen en el frontend

## 🎉 ¡Listo!

Tu proyecto está configurado y listo para usar. Si encuentras algún problema, revisa la sección de "Solución de Problemas" arriba.

