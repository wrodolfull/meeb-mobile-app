# 📋 Guia Completo de Variáveis de Ambiente

Este guia explica todas as variáveis de ambiente necessárias para o aplicativo, com foco especial em **notificações push**.

## 🚨 Variáveis OBRIGATÓRIAS para Notificações Push

Para que as notificações push funcionem, você **DEVE** configurar o Firebase. Sem isso, as notificações não funcionarão.

### 🔥 Configuração do Firebase

#### 1. Criar Projeto no Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Clique em **"Adicionar projeto"** ou selecione um projeto existente
3. Preencha o nome do projeto (ex: "Meeb App")
4. Aceite os termos e clique em **"Criar projeto"**
5. Aguarde a criação do projeto

#### 2. Configurar App Android

1. No Firebase Console, clique no ícone do **Android** (ou "Adicionar app" > Android)
2. **Package name**: `com.chatwoot.app` (ou o que você configurou no `app.config.ts`)
3. **App nickname** (opcional): Meeb Android
4. **Debug signing certificate SHA-1** (opcional para desenvolvimento)
5. Clique em **"Registrar app"**
6. **Baixe o arquivo `google-services.json`**
7. Coloque o arquivo na **raiz do projeto** (`chatwoot-mobile-app/google-services.json`)
8. No arquivo `.env`, defina:
   ```env
   EXPO_PUBLIC_ANDROID_GOOGLE_SERVICES_FILE=./google-services.json
   ``` 

#### 3. Configurar App iOS

1. No Firebase Console, clique no ícone do **iOS** (ou "Adicionar app" > iOS)
2. **Bundle ID**: `com.chatwoot.app` (ou o que você configurou no `app.config.ts`)
3. **App nickname** (opcional): Meeb iOS
4. **App Store ID** (opcional): deixe em branco se ainda não publicou
5. Clique em **"Registrar app"**
6. **Baixe o arquivo `GoogleService-Info.plist`**
7. Coloque o arquivo na **raiz do projeto** (`chatwoot-mobile-app/GoogleService-Info.plist`)
8. No arquivo `.env`, defina:
   ```env
   EXPO_PUBLIC_IOS_GOOGLE_SERVICES_FILE=./GoogleService-Info.plist
   ```

#### 4. Habilitar Cloud Messaging (FCM)

1. No Firebase Console, vá em **"Cloud Messaging"** no menu lateral
2. Certifique-se de que está habilitado
3. Para **iOS**, configure também o APNs:
   - Vá em **Configurações do Projeto** (ícone de engrenagem) > **Cloud Messaging** > **iOS**
   - Você precisa de um certificado APNs da Apple
   - Opções:
     - **APNs Authentication Key** (recomendado): mais fácil de configurar
     - **APNs Certificates**: requer renovação periódica

#### 5. Obter APNs Authentication Key (iOS)

1. Acesse o [Apple Developer Portal](https://developer.apple.com/account/)
2. Vá em **Certificates, Identifiers & Profiles**
3. Clique em **Keys** no menu lateral
4. Clique no **+** para criar uma nova chave
5. Dê um nome (ex: "Meeb Push Notifications")
6. Marque **Apple Push Notifications service (APNs)**
7. Clique em **Continue** e depois **Register**
8. **Baixe o arquivo `.p8`** (você só pode baixar uma vez!)
9. Anote o **Key ID**
10. No Firebase Console, faça upload do arquivo `.p8` e informe o Key ID

## 📝 Variáveis Opcionais (mas úteis)

### Expo EAS Build

**Onde obter:**
- Execute `eas init` no terminal (se ainda não tiver configurado)
- Ou acesse: https://expo.dev/accounts/[seu-usuario]/projects/[seu-projeto]/settings
- O Project ID aparece nas configurações do projeto

```env
EXPO_PUBLIC_PROJECT_ID=seu-project-id-aqui
```

### Sentry (Monitoramento de Erros)

**Onde obter:**
1. Acesse [Sentry.io](https://sentry.io/)
2. Crie uma conta ou faça login
3. Crie um novo projeto (escolha React Native)
4. Vá em **Settings** > **Projects** > **[Seu Projeto]** > **Client Keys (DSN)**
5. Copie o DSN

```env
EXPO_PUBLIC_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx
EXPO_PUBLIC_SENTRY_ORG_NAME=sua-organizacao
EXPO_PUBLIC_SENTRY_PROJECT_NAME=meeb-mobile
```

### Analytics (June.so)

**Onde obter:**
1. Acesse [June.so](https://www.june.so/)
2. Crie uma conta e projeto
3. Vá em **Settings** > **SDK Keys**
4. Copie o SDK Key

```env
EXPO_PUBLIC_JUNE_SDK_KEY=seu-sdk-key-aqui
```

### Chatwoot Widget

**Onde obter:**
1. Acesse seu painel do Chatwoot
2. Vá em **Settings** > **Inboxes** > **[Seu Inbox]** > **Settings**
3. Copie o **Website Token**
4. Use a URL base do seu Chatwoot

```env
EXPO_PUBLIC_CHATWOOT_WEBSITE_TOKEN=seu-token-aqui
EXPO_PUBLIC_CHATWOOT_BASE_URL=https://chat.bridgesolucoes.com.br
```

## 🛠️ Como Usar

1. **Copie o arquivo de exemplo:**
   ```bash
   cp .env.example .env
   ```

2. **Edite o arquivo `.env`** e preencha com seus valores

3. **IMPORTANTE:** O arquivo `.env` já está no `.gitignore`, então não será commitado

4. **Reinicie o servidor** após alterar variáveis de ambiente:
   ```bash
   pnpm start
   ```

## ✅ Checklist de Configuração

Para notificações push funcionarem:

- [ ] Projeto criado no Firebase Console
- [ ] App Android registrado no Firebase
- [ ] Arquivo `google-services.json` baixado e colocado na raiz do projeto
- [ ] Variável `EXPO_PUBLIC_ANDROID_GOOGLE_SERVICES_FILE` configurada no `.env`
- [ ] App iOS registrado no Firebase (se for compilar para iOS)
- [ ] Arquivo `GoogleService-Info.plist` baixado e colocado na raiz do projeto
- [ ] Variável `EXPO_PUBLIC_IOS_GOOGLE_SERVICES_FILE` configurada no `.env`
- [ ] Cloud Messaging habilitado no Firebase
- [ ] APNs configurado no Firebase (para iOS)
- [ ] Executado `pnpm run generate` para atualizar projetos nativos
- [ ] App compilado e testado em dispositivo físico

## 🔍 Verificando se Está Funcionando

1. **Compile o app:**
   ```bash
   pnpm run generate
   pnpm run run:android
   # ou
   pnpm run run:ios
   ```

2. **Faça login no app**

3. **Verifique os logs** - você deve ver mensagens sobre o token FCM sendo gerado

4. **Teste uma notificação** - envie uma mensagem de teste do backend do Chatwoot

## 📚 Recursos Adicionais

- [Documentação do Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- [Documentação do Expo EAS Build](https://docs.expo.dev/build/introduction/)
- [Documentação do Sentry React Native](https://docs.sentry.io/platforms/react-native/)
- [Documentação do Chatwoot](https://www.chatwoot.com/docs)

## ⚠️ Problemas Comuns

### Notificações não funcionam

1. Verifique se os arquivos `google-services.json` e `GoogleService-Info.plist` estão na raiz do projeto
2. Verifique se as variáveis de ambiente estão corretas no `.env`
3. Execute `pnpm run generate` novamente após adicionar os arquivos
4. Certifique-se de que o Cloud Messaging está habilitado no Firebase
5. Para iOS, verifique se o APNs está configurado corretamente

### Erro ao compilar

1. Verifique se todos os arquivos necessários estão presentes
2. Verifique se as variáveis de ambiente estão corretas
3. Limpe o cache: `pnpm start --clear`
4. Regenere os projetos nativos: `pnpm run generate`

