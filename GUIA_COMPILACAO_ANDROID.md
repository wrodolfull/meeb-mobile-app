# 📱 Guia Completo: Compilar APK para Android

Este guia explica como gerar um arquivo APK para instalar no Android.

## 🎯 Opções de Compilação

Você tem **3 opções principais** para gerar um APK:

1. **Build Local com EAS** (Recomendado para testes rápidos) - Gera APK na sua máquina
2. **Build na Nuvem com EAS** (Recomendado para produção) - Gera APK/AAB na nuvem
3. **Build Direto com Gradle** (Alternativa) - Compila diretamente usando Android Studio

---

## ✅ Pré-requisitos

Antes de compilar, certifique-se de ter:

- [ ] **Node.js** instalado (versão 18 ou superior)
- [ ] **Android Studio** instalado e configurado
- [ ] **Java JDK** instalado (versão 17 ou superior)
- [ ] **EAS CLI** instalado: `npm install -g eas-cli` ou `pnpm add -g eas-cli`
- [ ] **Variáveis de ambiente** configuradas (veja `GUIA_VARIAVEIS_AMBIENTE.md`)
- [ ] **Arquivo `.env`** criado e preenchido

---

## 🚀 Opção 1: Build Local com EAS (Recomendado)

Esta opção compila o APK na sua máquina usando o EAS Build localmente.

### Passo 1: Instalar EAS CLI (se ainda não tiver)

```powershell
npm install -g eas-cli
# ou
pnpm add -g eas-cli
```

### Passo 2: Fazer Login no EAS (primeira vez)

```powershell
eas login
```

Você será redirecionado para o navegador para fazer login com sua conta Expo.

### Passo 3: Configurar o Projeto (primeira vez)

```powershell
eas build:configure
```

Isso criará/atualizará o arquivo `eas.json`.

### Passo 4: Gerar Projetos Nativos (se ainda não fez)

```powershell
pnpm run generate
```

Este comando gera as pastas `android/` e `ios/` com os projetos nativos.

### Passo 5: Compilar o APK

```powershell
pnpm run build:android:local
```

**Ou diretamente:**

```powershell
eas build -p android --profile production --local
```

### Onde encontrar o APK?

Após a compilação, o arquivo será gerado na **pasta raiz do projeto**:
- `app-release.apk` ou
- `app-release.aab` (Android App Bundle)

**Nota:** Por padrão, o EAS gera um **AAB** (Android App Bundle), que é o formato recomendado para publicação na Play Store. Para gerar um **APK** diretamente, veja a seção "Gerar APK ao invés de AAB" abaixo.

---

## ☁️ Opção 2: Build na Nuvem com EAS

Esta opção compila na nuvem do Expo, não requer Android Studio instalado.

### Passo 1: Fazer Login no EAS

```powershell
eas login
```

### Passo 2: Configurar o Projeto

```powershell
eas build:configure
```

### Passo 3: Compilar na Nuvem

```powershell
pnpm run build:android
```

**Ou diretamente:**

```powershell
eas build -p android --profile production
```

### Passo 4: Baixar o APK

Após a compilação (pode levar 10-20 minutos), você receberá um link para baixar o APK/AAB.

---

## 🔧 Opção 3: Build Direto com Gradle (Android Studio)

Esta opção compila diretamente usando o Gradle do Android Studio.

### Passo 1: Gerar Projetos Nativos

```powershell
pnpm run generate
```

### Passo 2: Abrir no Android Studio

1. Abra o **Android Studio**
2. Clique em **"Open"** ou **"File" > "Open"**
3. Navegue até a pasta `chatwoot-mobile-app/android`
4. Aguarde o Gradle sincronizar

### Passo 3: Compilar o APK

**Opção A: Via Interface do Android Studio**

1. Vá em **"Build" > "Build Bundle(s) / APK(s)" > "Build APK(s)"**
2. Aguarde a compilação
3. O APK será gerado em: `android/app/build/outputs/apk/release/app-release.apk`

**Opção B: Via Terminal**

```powershell
cd android
.\gradlew assembleRelease
```

O APK será gerado em: `android/app/build/outputs/apk/release/app-release.apk`

---

## 📦 Gerar APK ao invés de AAB

Por padrão, o EAS gera um **AAB** (Android App Bundle). Para gerar um **APK** diretamente:

### Método 1: Modificar eas.json

Edite o arquivo `eas.json` e adicione a opção `buildType`:

```json
{
  "build": {
    "production": {
      "autoIncrement": true,
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

Depois execute:

```powershell
pnpm run build:android:local
```

### Método 2: Converter AAB para APK

Se você já tem um AAB, pode convertê-lo para APK usando o [bundletool](https://github.com/google/bundletool):

```powershell
# Baixe o bundletool
# Depois execute:
java -jar bundletool.jar build-apks --bundle=app-release.aab --output=app-release.apks --mode=universal
```

---

## 🔐 Assinatura do APK

Para instalar em dispositivos, o APK precisa estar assinado. O EAS e o Gradle fazem isso automaticamente com uma chave de debug para testes.

### Para Produção (Play Store)

Para publicar na Play Store, você precisa de uma **chave de assinatura de produção**:

1. **Criar uma chave de assinatura:**
   ```powershell
   keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Configurar no EAS:**
   - Acesse: https://expo.dev/accounts/[seu-usuario]/projects/[seu-projeto]/credentials
   - Faça upload da chave ou configure via `eas credentials`

---

## 📋 Checklist Antes de Compilar

- [ ] Dependências instaladas: `pnpm install`
- [ ] Arquivo `.env` criado e preenchido
- [ ] Arquivos do Firebase configurados (se usar notificações push)
- [ ] Projetos nativos gerados: `pnpm run generate`
- [ ] EAS CLI instalado e logado: `eas login`
- [ ] Projeto configurado: `eas build:configure`

---

## 🐛 Resolução de Problemas

### Erro: "EAS CLI not found"

```powershell
npm install -g eas-cli
# ou
pnpm add -g eas-cli
```

### Erro: "Android SDK not found"

1. Abra o **Android Studio**
2. Vá em **"Tools" > "SDK Manager"**
3. Instale o **Android SDK** e **SDK Platform Tools**
4. Configure a variável de ambiente `ANDROID_HOME`:
   ```powershell
   # No PowerShell (temporário):
   $env:ANDROID_HOME = "C:\Users\SeuUsuario\AppData\Local\Android\Sdk"
   
   # Ou configure permanentemente nas Variáveis de Ambiente do Windows
   ```

### Erro: "Java not found"

1. Instale o **Java JDK 17** ou superior
2. Configure a variável `JAVA_HOME`:
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
   ```

### Erro: "Gradle build failed"

```powershell
# Limpar build do Android
cd android
.\gradlew clean
cd ..
pnpm run generate
```

### APK muito grande

O APK pode ficar grande (50-100MB) porque inclui todas as dependências nativas. Isso é normal para apps React Native/Expo.

Para reduzir o tamanho:
- Use **AAB** ao invés de APK (reduz ~30-40%)
- Habilite **ProGuard** (já está habilitado no `app.config.ts`)
- Use **App Splitting** na Play Store

---

## 📱 Instalando o APK no Dispositivo

### Método 1: Via USB (ADB)

```powershell
# Conectar dispositivo via USB com depuração USB ativada
adb devices

# Instalar o APK
adb install app-release.apk
```

### Método 2: Transferir e Instalar Manualmente

1. Transfira o arquivo `app-release.apk` para o dispositivo Android
2. No dispositivo, abra o arquivo
3. Permita "Instalar de fontes desconhecidas" se solicitado
4. Toque em "Instalar"

---

## 🎯 Comandos Rápidos de Referência

```powershell
# Instalar dependências
pnpm install

# Gerar projetos nativos
pnpm run generate

# Build local (APK/AAB)
pnpm run build:android:local

# Build na nuvem
pnpm run build:android

# Executar no dispositivo/emulador
pnpm run run:android

# Limpar cache
pnpm run clean
```

---

## 📚 Recursos Adicionais

- [Documentação do EAS Build](https://docs.expo.dev/build/introduction/)
- [Documentação do Android Build](https://docs.expo.dev/build-reference/android-builds/)
- [Guia de Assinatura de Apps Android](https://developer.android.com/studio/publish/app-signing)

---

## ✅ Próximos Passos Após Compilar

1. **Testar o APK** em diferentes dispositivos Android
2. **Verificar notificações push** (se configurado)
3. **Testar todas as funcionalidades**
4. **Preparar para publicação** na Play Store (se for o caso)

---

**Pronto!** Agora você sabe como compilar um APK para Android. 🎉

