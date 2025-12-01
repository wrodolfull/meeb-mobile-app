# Resolver Erro "App Entry Not Found"

## Solução Rápida

### 1. Parar o servidor atual
- Pressione `Ctrl+C` no terminal onde o servidor está rodando

### 2. Limpar o cache do Metro Bundler
```powershell
pnpm start --clear
```

OU limpar manualmente:
```powershell
# Limpar cache do watchman
watchman watch-del-all

# Limpar cache do Metro
rm -rf node_modules/.cache
# ou no Windows:
rmdir /s /q node_modules\.cache

# Limpar cache do Expo
npx expo start --clear
```

### 3. Reiniciar no modo Expo Go (sem dev-client)
```powershell
npx expo start --go
```

OU pressionar `s` quando o servidor iniciar para alternar para Expo Go.

## Alternativa: Usar Development Build

Se continuar dando erro com Expo Go, use development build (recomendado para este projeto):

```powershell
# 1. Parar o servidor atual (Ctrl+C)

# 2. Limpar cache
pnpm start --clear

# 3. Gerar projetos nativos
pnpm run generate

# 4. Executar no Android
pnpm run run:android
```

## Por que isso acontece?

O projeto está configurado para usar **development build** (`--dev-client`), mas você está tentando usar **Expo Go**. Isso pode causar conflitos porque:

- Development build requer um app compilado
- Expo Go é um app genérico que não tem todas as dependências nativas

## Recomendação

Para este projeto, é melhor usar **development build** porque:
- ✅ Tem dependências nativas (Firebase, etc.)
- ✅ Permite testar ícones personalizados
- ✅ Funciona melhor com todas as features

Execute:
```powershell
pnpm run generate
pnpm run run:android
```

