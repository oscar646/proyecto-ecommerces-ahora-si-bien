# 🚀 Guía de Migración a Laravel - Completada

## ✅ Migración Completada

El sistema ha sido migrado exitosamente de Supabase a Laravel. A continuación encontrarás toda la información necesaria para ejecutar y usar el nuevo sistema.

---

## 📁 Estructura del Proyecto

```
letras-y-tinta-ui-main/          # Frontend (React + Vite)
letras-y-tinta-backend/           # Backend (Laravel)
```

---

## 🔧 Configuración del Backend (Laravel)

### 1. Configurar Base de Datos

Edita el archivo `.env` en `letras-y-tinta-backend/`:

```env
DB_CONNECTION=sqlite
# O si prefieres MySQL/PostgreSQL:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=letras_y_tinta
# DB_USERNAME=root
# DB_PASSWORD=
```

**Nota:** Por defecto Laravel usa SQLite, que funciona sin configuración adicional.

### 2. Ejecutar Migraciones

```bash
cd letras-y-tinta-backend
php artisan migrate
```

### 3. Iniciar el Servidor Laravel

```bash
php artisan serve
```

El servidor estará disponible en: **http://localhost:8000**

---

## 🎨 Configuración del Frontend (React)

### 1. Configurar URL de la API

Crea un archivo `.env` en la raíz del proyecto frontend (`letras-y-tinta-ui-main/`):

```env
VITE_API_URL=http://localhost:8000/api
```

### 2. Instalar Dependencias (si no lo has hecho)

```bash
cd letras-y-tinta-ui-main
npm install
```

### 3. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

El frontend estará disponible en: **http://localhost:8080**

---

## 🔐 Panel de Administración

### Acceso al CRUD de Inventario

El panel de administración está disponible en una ruta separada que **NO es accesible desde la navegación principal**:

**URL:** `http://localhost:8000/admin/products`

### Funcionalidades del Panel Admin:

- ✅ **Listar productos** - Ver todos los productos con su información
- ✅ **Crear producto** - Agregar nuevos productos al inventario
- ✅ **Editar producto** - Modificar información de productos existentes
- ✅ **Eliminar producto** - Remover productos del inventario
- ✅ **Gestión de stock** - Actualizar cantidad disponible
- ✅ **Gestión de precios** - Modificar precios y ofertas
- ✅ **Categorías** - Asignar categorías a productos

### Características de Seguridad:

- El panel admin está en una ruta separada (`/admin`)
- No aparece en la navegación principal del sitio
- Solo accesible escribiendo directamente la URL
- En producción, deberías agregar autenticación

---

## 📡 Endpoints de la API

### Productos

- `GET /api/products` - Listar todos los productos
  - Query params: `?category=cuadernos&search=texto`
- `GET /api/products/{id}` - Obtener un producto específico

### Órdenes

- `POST /api/orders` - Crear una nueva orden
  - Body: `{ customer_name, customer_email, customer_phone, shipping_address, items: [{ product_id, quantity }] }`

---

## 🗄️ Estructura de Base de Datos

### Tablas Creadas:

1. **products** - Productos del catálogo
2. **orders** - Pedidos de clientes
3. **order_items** - Items de cada pedido

### Campos Principales:

**products:**
- id (UUID)
- name, description, price, original_price
- category, image
- is_new, is_on_sale, stock

**orders:**
- id (UUID)
- customer_name, customer_email, customer_phone
- shipping_address, total, status

**order_items:**
- id (UUID)
- order_id, product_id
- product_name, product_price, quantity, subtotal

---

## 🔄 Cambios Realizados

### Frontend:

1. ✅ Creado servicio API (`src/services/api.ts`)
2. ✅ Actualizado `Catalog.tsx` para usar API Laravel
3. ✅ Actualizado `ProductDetail.tsx` para usar API Laravel
4. ✅ Actualizado `FeaturedProducts.tsx` para usar API Laravel
5. ✅ Actualizado `CartContext.tsx` para usar UUIDs (string) en lugar de números
6. ✅ Actualizado `ProductCard.tsx` para usar UUIDs

### Backend:

1. ✅ Creadas migraciones de base de datos
2. ✅ Creados modelos Eloquent (Product, Order, OrderItem)
3. ✅ Creados controladores API (ProductController, OrderController)
4. ✅ Creado panel de administración (Admin/ProductController)
5. ✅ Configurado CORS para permitir peticiones del frontend
6. ✅ Creadas vistas Blade para el panel admin

---

## 🚦 Cómo Ejecutar Todo

### Terminal 1 - Backend Laravel:
```bash
cd letras-y-tinta-backend
php artisan serve
```

### Terminal 2 - Frontend React:
```bash
cd letras-y-tinta-ui-main
npm run dev
```

### Acceder:

- **Frontend (Tienda):** http://localhost:8080
- **Backend API:** http://localhost:8000/api/products
- **Panel Admin:** http://localhost:8000/admin/products

---

## 📝 Próximos Pasos Recomendados

1. **Agregar Autenticación al Panel Admin**
   - Implementar login para proteger `/admin`
   - Usar Laravel Sanctum o Breeze

2. **Subir Imágenes**
   - Implementar upload de imágenes en lugar de URLs
   - Usar Laravel Storage

3. **Poblar Base de Datos**
   - Crear productos de ejemplo desde el panel admin
   - O usar seeders de Laravel

4. **Mejorar Validaciones**
   - Agregar más validaciones en el frontend
   - Mejorar mensajes de error

5. **Implementar Búsqueda Avanzada**
   - Filtros adicionales
   - Ordenamiento
   - Paginación

---

## ⚠️ Notas Importantes

1. **CORS:** Ya está configurado para `localhost:8080` y `localhost:5173`. Si usas otro puerto, actualiza `config/cors.php`

2. **Base de Datos:** Por defecto usa SQLite. Para producción, considera MySQL o PostgreSQL.

3. **Seguridad:** El panel admin actualmente no tiene autenticación. Agrégalo antes de poner en producción.

4. **Variables de Entorno:** Asegúrate de tener `VITE_API_URL` configurado en el frontend.

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to API"
- Verifica que Laravel esté corriendo en el puerto 8000
- Verifica la variable `VITE_API_URL` en el frontend
- Revisa la configuración de CORS

### Error: "Table not found"
- Ejecuta `php artisan migrate` en el backend

### Error: "CORS policy"
- Verifica `config/cors.php` en Laravel
- Asegúrate de que el origen del frontend esté permitido

---

¡La migración está completa! 🎉

