function mapMessage(message) {
  if (!message) return "Ocorreu um erro. Por favor tente novamente.";
  const m = String(message).toLowerCase();

  if (
    m.includes("não autorizado") ||
    (m.includes("sess") && m.includes("expir"))
  ) {
    return "Sessão expirada — por favor faça login novamente.";
  }
  if (m.includes("sessão expirada") || m.includes("session expired")) {
    return "Sessão expirada — por favor faça login novamente.";
  }
  if (m.includes("recurso não encontrado") || m.includes("not found")) {
    return "Recurso não encontrado.";
  }
  if (m.includes("sem permissão") || m.includes("forbidden")) {
    return "Acesso negado.";
  }
  if (
    m.includes("falha") ||
    m.includes("failed") ||
    m.includes("erro na requisição") ||
    m.includes("erro ao comunicar")
  ) {
    return "Erro ao comunicar com o servidor. Tente novamente mais tarde.";
  }

  // Fallback: mostrar a mensagem curta (não expor dados sensíveis)
  const text = String(message);
  return text.length > 120 ? `${text.slice(0, 120)}...` : text;
}

export default function ErrorAlert({ message, onDismiss, fixed = false }) {
  const userMessage = mapMessage(message);

  const content = (
    <div className="p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 rounded-lg flex justify-between items-center shadow-lg">
      <span className="mr-4">{userMessage}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-red-700 dark:text-red-200 hover:font-bold transition"
        >
          ✕
        </button>
      )}
    </div>
  );

  if (fixed) {
    return (
      <div className="fixed top-4 right-4 z-50 max-w-sm w-full">{content}</div>
    );
  }

  return content;
}
