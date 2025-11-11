# 🚀 Guía Rápida: Cómo Ejecutar el Proyecto

## ⚡ Inicio Rápido (3 pasos)

### 1. Instalar Node.js
Si no tienes Node.js instalado:
- Descarga desde: https://nodejs.org/ (versión 18 o superior)
- O usa nvm: https://github.com/nvm-sh/nvm

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Ejecutar el Proyecto
```bash
npm run dev
```

**¡Listo!** El proyecto estará disponible en: **http://localhost:8080**

---

## 📋 Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo (puerto 8080) |
| `npm run build` | Construye la app para producción |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Verifica errores de código |

---

## ⚙️ Configuración Opcional (Supabase)

Si quieres conectar el proyecto a Supabase (actualmente usa datos de prueba):

1. Crea un archivo `.env` en la raíz del proyecto:
```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=tu_clave_publica
```

2. Obtén estas credenciales desde tu proyecto en: https://supabase.com

---

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
# Elimina node_modules y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Puerto 8080 ocupado
Edita `vite.config.ts` y cambia el puerto:
```typescript
server: {
  port: 3000, // o cualquier otro puerto disponible
}
```

### Error de permisos (Windows)
Ejecuta PowerShell como Administrador

---

## 📝 Notas

- El proyecto funciona **sin Supabase** usando datos de prueba
- Los cambios se reflejan automáticamente (Hot Reload)
- Usa Chrome, Firefox o Edge para mejor compatibilidad

