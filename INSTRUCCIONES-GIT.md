# 📤 Instrucciones para Subir a GitHub

## ✅ Comandos Ejecutados

Ya se ejecutaron los siguientes comandos:
1. `git init` - Inicialización del repositorio
2. `git remote add origin https://github.com/Manuelherrera22/DIANA-UG.git` - Conexión con GitHub
3. `git add .` - Archivos agregados al staging
4. `git commit -m "..."` - Commit realizado
5. `git branch -M main` - Rama renombrada a main
6. `git push -u origin main` - Intento de push

## 🔐 Si Necesitas Autenticación

Si el push requiere autenticación, tienes dos opciones:

### Opción 1: Usar GitHub Desktop (Más Fácil)
1. Descarga [GitHub Desktop](https://desktop.github.com/)
2. Abre GitHub Desktop
3. File > Add Local Repository
4. Selecciona la carpeta "Diana UG"
5. Haz clic en "Publish repository"
6. Selecciona el repositorio "DIANA-UG"
7. Haz clic en "Publish repository"

### Opción 2: Usar Token de Acceso Personal

1. **Crear Token en GitHub:**
   - Ve a GitHub.com > Settings > Developer settings > Personal access tokens > Tokens (classic)
   - Click en "Generate new token (classic)"
   - Dale un nombre (ej: "Diana UG")
   - Selecciona scope: `repo` (todos los permisos de repositorio)
   - Click en "Generate token"
   - **COPIA EL TOKEN** (solo se muestra una vez)

2. **Hacer Push:**
   ```powershell
   git push -u origin main
   ```
   - Username: `Manuelherrera22`
   - Password: **Pega el token que copiaste** (no tu contraseña)

### Opción 3: Ejecutar el Script Automático

Ejecuta en PowerShell:
```powershell
.\git-push.ps1
```

## 📋 Comandos Manuales (Si es Necesario)

Si necesitas ejecutar los comandos manualmente:

```powershell
# Navegar a la carpeta
cd "C:\Users\Corvus\Desktop\Diana UG"

# Verificar estado
git status

# Agregar archivos
git add .

# Hacer commit
git commit -m "Initial commit: Sitio web completo para Diana UG Salon"

# Configurar rama
git branch -M main

# Verificar remote
git remote -v

# Hacer push (te pedirá credenciales)
git push -u origin main
```

## ✅ Verificar que Funcionó

Después del push, verifica en:
- https://github.com/Manuelherrera22/DIANA-UG
- Deberías ver todos los archivos del proyecto

## 🚀 Siguiente Paso: Conectar con Netlify

Una vez que el código esté en GitHub:

1. Ve a [app.netlify.com](https://app.netlify.com)
2. "Add new site" > "Import an existing project"
3. Selecciona GitHub y autoriza
4. Elige el repositorio "DIANA-UG"
5. Netlify detectará automáticamente la configuración
6. Click en "Deploy site"
7. ¡Tu sitio estará en línea en 1-2 minutos!

## 🔄 Para Futuras Actualizaciones

Cada vez que hagas cambios:

```powershell
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify detectará automáticamente los cambios y hará deploy.

---

**¿Problemas?** Verifica que:
- ✅ Git esté instalado (`git --version`)
- ✅ Tengas conexión a internet
- ✅ El repositorio exista en GitHub
- ✅ Tengas permisos para hacer push

