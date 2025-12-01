# Guia de Customização - Logo e Nome do App

## 📱 Caminhos dos Logos/Ícones

### Ícones do App (exibidos na tela inicial do dispositivo)
1. **`assets/icon.png`** - Ícone principal do app (1024x1024px recomendado)
   - Usado no iOS e Android
   - Configurado em: `app.config.ts` linha 9

2. **`assets/adaptive-icon.png`** - Ícone adaptativo para Android
   - Usado no Android (foreground)
   - Configurado em: `app.config.ts` linha 39

3. **`assets/splash.png`** - Tela de splash (tela inicial de carregamento)
   - Exibida quando o app está iniciando
   - Configurado em: `app.config.ts` linha 14

### Logos internos (usados dentro do app)
4. **`src/assets/images/logo.png`** - Logo usado dentro da aplicação
5. **`src/assets/local/logo.png`** - Logo local usado em componentes

## ✅ Alteração do Nome

O nome do app foi alterado de **"Chatwoot"** para **"Meeb"** no arquivo `app.config.ts`.

## 📱 Suporte iOS e Android

Sim! Este aplicativo suporta **iOS e Android**. O Expo permite compilar para ambas as plataformas.

## 🔨 Como Compilar

### Pré-requisitos
1. Node.js instalado
2. Expo CLI instalado: `npm install -g expo-cli`
3. Para iOS: Xcode (apenas no macOS)
4. Para Android: Android Studio

### Opção 1: Build Local (Recomendado para testes)

#### Android (Local)
```bash
npm run build:android:local
# ou
pnpm run build:android:local
```

#### iOS (Local - apenas no macOS)
```bash
npm run build:ios:local
# ou
pnpm run build:ios:local
```

#### Ambos (Local)
```bash
npm run build:all:local
# ou
pnpm run build:all:local
```

### Opção 2: Build na Nuvem (EAS Build)

#### Android
```bash
npm run build:android
# ou
pnpm run build:android
```

#### iOS
```bash
npm run build:ios
# ou
pnpm run build:ios
```

#### Ambos
```bash
npm run build:all
# ou
pnpm run build:all
```

### Opção 3: Desenvolvimento (Expo Go)

Para testar rapidamente sem compilar:
```bash
npm start
# ou
pnpm start
```

Depois escaneie o QR code com o app Expo Go no seu celular.

### Opção 4: Build Nativo com Expo Prebuild

1. Gerar os projetos nativos:
```bash
npm run generate
# ou
pnpm run generate
```

2. Executar no dispositivo:
```bash
# Android
npm run run:android
# ou
pnpm run run:android

# iOS (apenas no macOS)
npm run run:ios
# ou
pnpm run run:ios
```

## 📝 Notas Importantes

1. **Tamanhos dos ícones recomendados:**
   - `icon.png`: 1024x1024px
   - `adaptive-icon.png`: 1024x1024px (foreground)
   - `splash.png`: 1284x2778px (ou proporcional)

2. **Bundle Identifier/Package:**
   - iOS: `com.chatwoot.app` (pode ser alterado em `app.config.ts` linha 21)
   - Android: `com.chatwoot.app` (pode ser alterado em `app.config.ts` linha 40)

3. **Para alterar o Bundle Identifier:**
   - Edite `app.config.ts`:
     - iOS: `bundleIdentifier: 'com.meeb.app'`
     - Android: `package: 'com.meeb.app'`

4. **Variáveis de ambiente:**
   - Crie um arquivo `.env` com as variáveis necessárias (veja `.env.example` se existir)

## 🚀 Próximos Passos

1. Substitua os arquivos de logo/ícone nas pastas mencionadas
2. Execute `npm run generate` para atualizar os projetos nativos
3. Compile usando um dos métodos acima
4. Teste no dispositivo físico ou emulador

