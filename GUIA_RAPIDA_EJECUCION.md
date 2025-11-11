# 🚀 Guía Rápida - Cómo Ejecutar el Proyecto en tu PC

## ✅ Estado Actual

Tu proyecto está **configurado y listo para ejecutar**. Ya se han creado:
- ✅ Archivo `.env` del backend (con clave generada)
- ✅ Archivo `.env` del frontend
- ✅ Base de datos SQLite creada
- ✅ Migraciones ejecutadas

## 📝 Pasos para Ejecutar (MUY SIMPLE)

### Paso 1: Abrir DOS Ventanas de CMD

Abre **dos ventanas de CMD** (Símbolo del sistema). Necesitas dos porque el backend y frontend corren en procesos separados.

**Para abrir CMD:**
- Presiona `Windows + R`
- Escribe `cmd` y presiona Enter
- O busca "Símbolo del sistema" en el menú de inicio

### Paso 2: CMD 1 - Iniciar el Backend (Laravel)

En la **primera ventana de CMD**, ejecuta estos comandos:

```cmd
cd /d "C:\Users\oscar\OneDrive\Escritorio\8 semestre\proyecto ecommerces ahora si bien\letras-y-tinta-backend"

php artisan serve
```

**Deberías ver:**
```
INFO  Server running on [http://127.0.0.1:8000]
```

✅ **¡El backend está corriendo!** Déjalo abierto.

### Paso 3: CMD 2 - Iniciar el Frontend (React)

En la **segunda ventana de CMD**, ejecuta estos comandos:

```cmd
cd /d "C:\Users\oscar\OneDrive\Escritorio\8 semestre\proyecto ecommerces ahora si bien\letras-y-tinta-ui-main"

npm install

npm run dev
```

**Nota:** `npm install` solo es necesario la primera vez o si instalas nuevas dependencias.

**Deberías ver algo como:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:8080/
  ➜  Network: use --host to expose
```

✅ **¡El frontend está corriendo!** Déjalo abierto.

## 🌐 Acceder al Proyecto

Abre tu navegador y visita:

### 1. **Tienda (Frontend)**
👉 **http://localhost:8080**

Aquí verás la tienda de la librería "Letras y Tinta" con todos los productos.

### 2. **Panel de Administración**
👉 **http://localhost:8000/admin/products**

Aquí puedes:
- Ver todos los productos
- Crear nuevos productos
- Editar productos existentes
- Eliminar productos

### 3. **API (Para verificar)**
👉 **http://localhost:8000/api/products**

Aquí verás los productos en formato JSON (útil para verificar que todo funciona).

## 🎯 Resumen Visual

```
┌─────────────────────────────────────────┐
│  CMD 1 (Backend)                        │
│  > php artisan serve                    │
│  → http://localhost:8000               │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  CMD 2 (Frontend)                       │
│  > npm run dev                          │
│  → http://localhost:8080               │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  NAVEGADOR                               │
│  • Tienda: http://localhost:8080        │
│  • Admin: http://localhost:8000/admin  │
└─────────────────────────────────────────┘
```

## ⚠️ Si Algo No Funciona

### Error: "php artisan serve" no funciona
- Verifica que PHP esté instalado: `php --version`
- Asegúrate de estar en la carpeta correcta del backend
- Verifica que el PATH de PHP esté configurado

### Error: "npm run dev" no funciona
- Verifica que Node.js esté instalado: `node --version`
- Ejecuta primero: `npm install`
- Asegúrate de estar en la carpeta correcta del frontend

### Error: "Cannot connect to API"
- Verifica que el backend esté corriendo (CMD 1)
- Verifica que veas el mensaje "Server running on [http://127.0.0.1:8000]"

### Error: "cd no funciona"
En CMD, usa `/d` después de `cd` para cambiar de unidad:
```cmd
cd /d "C:\ruta\completa\al\proyecto"
```

### Puerto ocupado
Si el puerto 8000 o 8080 está ocupado:
- **Backend:** `php artisan serve --port=8001` (y actualiza el .env del frontend)
- **Frontend:** Edita `vite.config.ts` y cambia el puerto

## 🛑 Cómo Detener los Servidores

Para detener los servidores, simplemente:
- Presiona `Ctrl + C` en cada ventana de CMD
- O cierra las ventanas de CMD

## 📝 Próxima Vez que Quieras Ejecutar

Solo necesitas:
1. Abrir 2 ventanas de CMD
2. Ejecutar `php artisan serve` en la CMD 1
3. Ejecutar `npm run dev` en la CMD 2
4. ¡Listo!

**No necesitas volver a configurar nada**, solo ejecutar los servidores.

## 🎉 ¡Listo para Usar!

Tu proyecto está completamente funcional. Puedes:
- ✅ Ver la tienda en http://localhost:8080
- ✅ Gestionar productos en http://localhost:8000/admin/products
- ✅ Crear, editar y eliminar productos desde el panel admin
- ✅ Ver los productos en la tienda

¡Disfruta tu ecommerce! 🚀

