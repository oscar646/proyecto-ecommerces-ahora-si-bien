# Script para crear el archivo .env en Windows PowerShell

$envContent = @"
VITE_API_URL=http://localhost:8000/api
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8 -NoNewline
Write-Host "Archivo .env creado exitosamente en letras-y-tinta-ui-main/"

