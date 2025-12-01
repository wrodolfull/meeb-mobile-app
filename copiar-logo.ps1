# Script para copiar logo_cor_sem_fundo2.png para todos os locais necessarios

Write-Host "Copiando logo para todos os locais..." -ForegroundColor Green

# Caminho base do projeto
$basePath = $PSScriptRoot

# Verificar se o arquivo fonte existe
$sourceFile = Join-Path $basePath "assets\logo_cor_sem_fundo2.png"
if (-not (Test-Path $sourceFile)) {
    Write-Host "ERRO: Arquivo nao encontrado!" -ForegroundColor Red
    Write-Host "Certifique-se de que logo_cor_sem_fundo2.png esta na pasta assets" -ForegroundColor Yellow
    exit 1
}

# Destinos para copiar
$destinations = @(
    "assets\icon.png",
    "assets\adaptive-icon.png",
    "assets\splash.png",
    "src\assets\images\logo.png",
    "src\assets\local\logo.png"
)

# Copiar para cada destino
foreach ($dest in $destinations) {
    $destPath = Join-Path $basePath $dest
    $destDir = Split-Path $destPath -Parent
    
    # Criar diretorio se nao existir
    if (-not (Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
        Write-Host "Diretorio criado: $destDir" -ForegroundColor Yellow
    }
    
    # Copiar arquivo
    Copy-Item -Path $sourceFile -Destination $destPath -Force
    if (Test-Path $destPath) {
        Write-Host "[OK] Copiado: $dest" -ForegroundColor Green
    } else {
        Write-Host "[ERRO] Erro ao copiar: $dest" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Concluido! Logo copiado para todos os locais." -ForegroundColor Green
Write-Host "Agora voce pode compilar o app com: pnpm run run:android" -ForegroundColor Cyan
