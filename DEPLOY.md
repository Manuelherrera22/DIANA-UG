# 🚀 Guía de Despliegue en Netlify

## Pasos Rápidos para Subir tu Sitio

### Método 1: Arrastrar y Soltar (5 minutos)

1. **Preparar archivos**
   - Asegúrate de tener todos estos archivos en una carpeta:
     - `index.html`
     - `styles.css`
     - `script.js`
     - `netlify.toml`
     - `_redirects`
     - `package.json`

2. **Subir a Netlify**
   - Ve a [app.netlify.com](https://app.netlify.com)
   - Inicia sesión o crea una cuenta (gratis)
   - En la página principal, busca la sección "Sites"
   - Arrastra la carpeta completa del proyecto a la zona de "Deploy"
   - Espera unos segundos mientras Netlify procesa el sitio

3. **¡Listo!**
   - Netlify te dará una URL automática tipo: `tu-sitio-123.netlify.app`
   - Tu sitio ya está en línea y funcionando

### Método 2: Con Git (Recomendado para actualizaciones)

1. **Crear repositorio en GitHub**
   ```bash
   # Si tienes Git instalado:
   git init
   git add .
   git commit -m "Initial commit - Diana UG Salon"
   ```
   - Crea un repositorio nuevo en GitHub
   - Sube los archivos usando GitHub Desktop o comandos Git

2. **Conectar con Netlify**
   - En Netlify, haz clic en "Add new site" > "Import an existing project"
   - Selecciona tu proveedor de Git (GitHub, GitLab, Bitbucket)
   - Autoriza Netlify a acceder a tus repositorios
   - Selecciona el repositorio "Diana UG"
   - Netlify detectará automáticamente la configuración

3. **Configuración automática**
   - Build command: (dejar vacío o el que está en netlify.toml)
   - Publish directory: `.` (punto)
   - Netlify usará la configuración de `netlify.toml`

4. **Deploy**
   - Haz clic en "Deploy site"
   - Espera 1-2 minutos
   - ¡Tu sitio estará en línea!

## Configuración Incluida

El proyecto ya incluye:

✅ **netlify.toml** - Configuración de build, headers y cache
✅ **_redirects** - Manejo de rutas para navegación SPA
✅ **Headers de seguridad** - Protección XSS, clickjacking, etc.
✅ **Cache optimizado** - Archivos CSS/JS se cachean por 1 año
✅ **Sin build necesario** - Sitio estático listo para servir

## Personalizar tu Dominio

1. En Netlify, ve a tu sitio
2. Click en "Domain settings"
3. Opciones:
   - **Dominio gratuito**: Ya tienes `tu-sitio.netlify.app`
   - **Dominio personalizado**: Agrega tu dominio (ej: `dianaug.com`)
   - Netlify configurará automáticamente SSL/HTTPS gratis

## Actualizar el Sitio

### Si usaste Arrastrar y Soltar:
- Simplemente arrastra la carpeta actualizada de nuevo

### Si usaste Git:
- Haz cambios en tus archivos
- Haz commit y push a GitHub
- Netlify detectará los cambios y hará deploy automático

## Funcionalidades de Netlify

- ✅ **HTTPS automático** - Tu sitio será seguro
- ✅ **CDN global** - Carga rápida en todo el mundo
- ✅ **Deploy automático** - Cada vez que actualices Git
- ✅ **Preview de branches** - Prueba cambios antes de publicar
- ✅ **Analytics** (opcional) - Estadísticas de visitas

## Solución de Problemas

### El sitio no carga
- Verifica que `index.html` esté en la raíz
- Revisa la consola de Netlify para errores

### Las imágenes no aparecen
- Asegúrate de que las URLs de imágenes sean válidas
- Considera subir imágenes a Netlify o usar un CDN

### Los estilos no se aplican
- Verifica que `styles.css` esté en la misma carpeta que `index.html`
- Revisa las rutas en el HTML

## Soporte

- Documentación de Netlify: [docs.netlify.com](https://docs.netlify.com)
- Comunidad: [community.netlify.com](https://community.netlify.com)

---

**¡Tu salón de uñas ya está listo para conquistar el mundo digital!** 💅✨

