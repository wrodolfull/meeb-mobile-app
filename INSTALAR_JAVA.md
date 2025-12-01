# Como Instalar e Configurar Java (JDK) para Android

## Problema
O erro `JAVA_HOME is not set and no 'java' command could be found` significa que o Java não está instalado ou configurado.

## Solução

### Opção 1: Instalar via Android Studio (Recomendado)

1. **Abra o Android Studio**
2. **Vá em `File` > `Settings` (ou `Preferences` no Mac)**
3. **Navegue até `Appearance & Behavior` > `System Settings` > `Android SDK`**
4. **Na aba `SDK Tools`, marque:**
   - ✅ Android SDK Build-Tools
   - ✅ Android SDK Command-line Tools
   - ✅ Android SDK Platform-Tools
   - ✅ Android Emulator
   - ✅ **JDK (Java Development Kit)** - IMPORTANTE!
5. **Clique em `Apply` e aguarde a instalação**

O Android Studio geralmente instala o JDK automaticamente.

### Opção 2: Instalar JDK Manualmente

1. **Baixe o JDK 17 (LTS):**
   - [Oracle JDK 17](https://www.oracle.com/java/technologies/downloads/#java17)
   - OU [OpenJDK 17](https://adoptium.net/temurin/releases/?version=17)

2. **Instale o JDK:**
   - Execute o instalador
   - Anote o caminho de instalação (geralmente `C:\Program Files\Java\jdk-17`)

3. **Configure as variáveis de ambiente:**

   **No Windows:**
   
   a. Pressione `Win + R`, digite `sysdm.cpl` e pressione Enter
   
   b. Vá na aba `Avançado` > `Variáveis de Ambiente`
   
   c. Em `Variáveis do sistema`, clique em `Novo`:
   
      - **Nome:** `JAVA_HOME`
      - **Valor:** `C:\Program Files\Java\jdk-17` (ou o caminho onde você instalou)
   
   d. Edite a variável `Path` e adicione:
      - `%JAVA_HOME%\bin`
   
   e. Clique em `OK` em todas as janelas

4. **Reinicie o PowerShell/Terminal**

5. **Verifique a instalação:**
   ```powershell
   java -version
   ```
   Deve mostrar algo como: `java version "17.0.x"`

### Opção 3: Configurar JAVA_HOME temporariamente (Rápido)

Se você já tem o Java instalado mas não está configurado, pode definir temporariamente:

```powershell
# Verificar se Java está instalado
java -version

# Se funcionar, encontrar o caminho:
where java

# Definir JAVA_HOME temporariamente (apenas nesta sessão)
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"  # Ajuste o caminho conforme necessário

# Verificar
echo $env:JAVA_HOME
```

Depois execute novamente:
```powershell
pnpm run run:android
```

## Verificar Instalação

Após instalar, verifique:

```powershell
java -version
javac -version
echo $env:JAVA_HOME
```

Todos devem retornar valores válidos.

## Depois de Instalar

1. **Feche e reabra o PowerShell/Terminal**
2. **Execute novamente:**
   ```powershell
   pnpm run run:android
   ```

## Versão Recomendada

- **JDK 17** (LTS) - Recomendado para React Native/Expo
- **JDK 11** - Também funciona, mas JDK 17 é melhor

## Nota Importante

Se você usar o Android Studio, ele geralmente já inclui o JDK. Você só precisa garantir que o JAVA_HOME está configurado apontando para o JDK do Android Studio:

```
C:\Program Files\Android\Android Studio\jbr
```

Ou onde o Android Studio instalou o JDK.

