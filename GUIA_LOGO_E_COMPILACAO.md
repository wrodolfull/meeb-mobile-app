# Guia: Aplicar Logo e Compilar para Android

## 📋 Passo 1: Copiar o Logo para Todos os Locais

Você já colocou o logo `logo_cor_sem_fundo2.png` na pasta `assets`. Agora precisa copiá-lo para os seguintes locais:

### Opção A: Usando PowerShell (Execute no diretório do projeto)

```powershell
# Navegue até o diretório do projeto primeiro
cd "C:\Users\gabsd\OneDrive\Área de Trabalho\app_meeb\chatwoot-mobile-app"

# Copie o logo para todos os locais necessários
Copy-Item -Path "assets\logo_cor_sem_fundo2.png" -Destination "assets\icon.png" -Force
Copy-Item -Path "assets\logo_cor_sem_fundo2.png" -Destination "assets\adaptive-icon.png" -Force
Copy-Item -Path "assets\logo_cor_sem_fundo2.png" -Destination "assets\splash.png" -Force
Copy-Item -Path "assets\logo_cor_sem_fundo2.png" -Destination "src\assets\images\logo.png" -Force
Copy-Item -Path "assets\logo_cor_sem_fundo2.png" -Destination "src\assets\local\logo.png" -Force
```

### Opção B: Manualmente (Copiar e Colar)

Copie o arquivo `assets\logo_cor_sem_fundo2.png` e cole (renomeando) nos seguintes locais:

1. `assets\icon.png` - Ícone principal do app
2. `assets\adaptive-icon.png` - Ícone adaptativo Android
3. `assets\splash.png` - Tela de splash
4. `src\assets\images\logo.png` - Logo usado na tela de login
5. `src\assets\local\logo.png` - Logo usado em componentes

## 📱 Passo 2: Compilar e Testar no Android

### Pré-requisitos

1. **Node.js** instalado (versão 18 ou superior)
2. **Android Studio** instalado e configurado
3. **Expo CLI** instalado globalmente:
   ```bash
   npm install -g expo-cli
   ```
4. **EAS CLI** (para builds):
   ```bash
   npm install -g eas-cli
   ```

### Opção 1: Desenvolvimento Rápido (Expo Go) - Para Testes Rápidos

```bash
# Instalar dependências (se ainda não instalou)
pnpm install

# Iniciar o servidor de desenvolvimento
pnpm start

# Ou especificamente para Android
pnpm start --android
```

**Depois:**
- Escaneie o QR code com o app Expo Go no seu celular Android
- Ou pressione `a` no terminal para abrir no emulador Android

### Opção 2: Build Local (APK/AAB) - Para Teste Real

```bash
# 1. Instalar dependências
pnpm install

# 2. Gerar projetos nativos (se ainda não fez)
pnpm run generate

# 3. Executar no dispositivo/emulador Android
pnpm run run:android

# OU compilar um APK para instalar manualmente:
pnpm run build:android:local
```

**Após a compilação:**
- O APK/AAB será gerado na pasta raiz do projeto
- Instale no dispositivo Android conectado ou no emulador

### Opção 3: Build na Nuvem (EAS Build) - Para Publicação

```bash
# 1. Fazer login no EAS (primeira vez)
eas login

# 2. Configurar o projeto (primeira vez)
eas build:configure

# 3. Compilar para Android
pnpm run build:android

# OU compilação local via EAS
pnpm run build:android:local
```

### Opção 4: Executar Diretamente no Emulador/Dispositivo

```bash
# Certifique-se de que o emulador Android está rodando
# ou que um dispositivo está conectado via USB com depuração USB ativada

# Executar no Android
pnpm run run:android

# Ou usando o Expo diretamente
npx expo run:android
```

## 🔧 Resolução de Problemas

### Erro: "Android SDK not found"
- Abra o Android Studio
- Vá em `Tools` > `SDK Manager`
- Instale o Android SDK
- Configure a variável de ambiente `ANDROID_HOME`

### Erro: "Metro bundler not starting"
```bash
# Limpar cache
pnpm run clean
# Ou
watchman watch-del-all
pnpm start --clear
```

### Erro: "Gradle build failed"
```bash
# Limpar build do Android
cd android
./gradlew clean
cd ..
pnpm run run:android
```

### O logo não aparece no app
1. Verifique se copiou o logo para todos os locais mencionados
2. Limpe o cache do Metro bundler:
   ```bash
   pnpm start --clear
   ```
3. Recompile o app:
   ```bash
   pnpm run generate
   pnpm run run:android
   ```

## 📝 Checklist Final

- [ ] Logo copiado para `assets/icon.png`
- [ ] Logo copiado para `assets/adaptive-icon.png`
- [ ] Logo copiado para `assets/splash.png`
- [ ] Logo copiado para `src/assets/images/logo.png`
- [ ] Logo copiado para `src/assets/local/logo.png`
- [ ] Dependências instaladas (`pnpm install`)
- [ ] Projetos nativos gerados (`pnpm run generate`)
- [ ] Emulador Android rodando OU dispositivo conectado
- [ ] App compilado e testado

## 🚀 Comandos Rápidos de Referência

```bash
# Desenvolvimento
pnpm start                    # Iniciar servidor de desenvolvimento
pnpm start --android          # Iniciar e abrir no Android

# Build e Execução
pnpm run generate             # Gerar projetos nativos
pnpm run run:android          # Executar no Android
pnpm run build:android:local  # Compilar APK localmente

# Limpeza
pnpm run clean                # Limpar cache
```

## 📱 Testando no Dispositivo Android Real

1. **Ativar Depuração USB:**
   - Vá em `Configurações` > `Sobre o telefone`
   - Toque 7 vezes em "Número da versão"
   - Volte e vá em `Configurações` > `Opções do desenvolvedor`
   - Ative "Depuração USB"

2. **Conectar via USB:**
   - Conecte o celular ao computador
   - Autorize a depuração USB quando solicitado

3. **Verificar conexão:**
   ```bash
   adb devices
   ```
   Deve mostrar seu dispositivo listado

4. **Executar:**
   ```bash
   pnpm run run:android
   ```

---

**Pronto!** Agora você tem o logo aplicado e sabe como compilar e testar no Android. 🎉

