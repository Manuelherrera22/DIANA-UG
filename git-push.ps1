# Script para hacer commit y push a GitHub
# Ejecuta este script si necesitas hacer push manualmente

Write-Host "=== Diana UG - Git Push Script ===" -ForegroundColor Cyan
Write-Host ""

# Verificar si git está instalado
try {
    $gitVersion = git --version
    Write-Host "Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Git no está instalado. Por favor instala Git primero." -ForegroundColor Red
    exit 1
}

# Verificar estado
Write-Host "Verificando estado del repositorio..." -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "Agregando todos los archivos..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Haciendo commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Sitio web completo para Diana UG Salon - Diseñador de uñas, reservas, galería y más"

Write-Host ""
Write-Host "Configurando rama main..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "Verificando remote..." -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "Haciendo push a GitHub..." -ForegroundColor Yellow
Write-Host "NOTA: Si te pide credenciales, ingresa tu usuario y token de GitHub" -ForegroundColor Cyan
git push -u origin main

Write-Host ""
Write-Host "=== ¡Completado! ===" -ForegroundColor Green
Write-Host "Tu código debería estar en: https://github.com/Manuelherrera22/DIANA-UG" -ForegroundColor Cyan

