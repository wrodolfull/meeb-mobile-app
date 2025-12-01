// Importação condicional para evitar erros de inicialização
let Snackbar: any = null;

try {
  // Tentar importar Snackbar, mas não falhar se houver problema
  const SnackbarModule = require('react-native-snackbar');
  if (SnackbarModule && SnackbarModule.default) {
    Snackbar = SnackbarModule.default;
    // Verificar se as propriedades necessárias existem
    if (!Snackbar.LENGTH_SHORT && !Snackbar.LENGTH_LONG) {
      Snackbar = null;
    }
  }
} catch (error) {
  // Ignorar erro de importação
  Snackbar = null;
}

interface ToastParams {
  message: string;
}

export const showToast = ({ message }: ToastParams): void => {
  try {
    // Verificar se Snackbar está disponível e funcionando
    if (
      Snackbar &&
      typeof Snackbar.show === 'function' &&
      (Snackbar.LENGTH_SHORT !== undefined || Snackbar.LENGTH_LONG !== undefined)
    ) {
      const duration = Snackbar.LENGTH_SHORT ?? (Snackbar.LENGTH_LONG ? 3000 : 2000);
      Snackbar.show({
        text: message,
        duration: duration,
      });
    } else {
      // Fallback: usar console.log se Snackbar não estiver disponível
      console.log('Toast:', message);
    }
  } catch (error) {
    // Em caso de erro, apenas logar no console
    console.log('Toast (error):', message);
  }
};
