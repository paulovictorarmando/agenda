import { API_URL, STORAGE_KEYS, API_ENDPOINTS } from "./config";

// Controls to avoid multiple concurrent refresh attempts
let isRefreshing = false;
let refreshPromise = null;

async function performRefresh(refreshToken) {
  const refreshResponse = await fetch(`${API_URL}${API_ENDPOINTS.REFRESH}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!refreshResponse.ok) {
    const errData = await refreshResponse.json().catch(() => ({}));
    throw new Error(errData.detail || "Falha ao renovar sessão");
  }

  const data = await refreshResponse.json();
  return data.access;
}

// Helper function para fazer fetch com token
async function fetchWithToken(url, options = {}) {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
      : null;

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  } else {
    // Nenhum token disponível — a requisição seguirá sem Authorization
  }

  try {
    let response = await fetch(url, {
      ...options,
      headers,
    });

    // Se receber 401, tentar renovar o access token usando o refresh token
    if (response.status === 401) {
      const refreshToken =
        typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
          : null;

      if (!refreshToken) {
        // Sem refresh token: forçar logout/redirect imediatamente
        if (typeof window !== "undefined") {
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          window.location.href = "/login";
        }
        throw new Error("Não autorizado");
      }

      try {
        if (!isRefreshing) {
          isRefreshing = true;
          refreshPromise = performRefresh(refreshToken).finally(() => {
            isRefreshing = false;
          });
        }

        const newAccessToken = await refreshPromise;

        // Guarda novo token e refaz a requisição original
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, newAccessToken);
        }

        headers.Authorization = `Bearer ${newAccessToken}`;
        response = await fetch(url, {
          ...options,
          headers,
        });
      } catch (err) {
        // Falha ao renovar: limpar sessão e redirecionar
        if (typeof window !== "undefined") {
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          window.location.href = "/login";
        }
        throw new Error(
          err.message || "Sessão expirada - faça login novamente",
        );
      }
    }

    // Se for 403, é um erro de permissão real
    if (response.status === 403) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || "Sem permissão para este recurso");
    }

    // Se for 404
    if (response.status === 404) {
      throw new Error("Recurso não encontrado");
    }

    // Se for um erro geral
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || "Erro na requisição");
    }

    const data = await response.json();
    return { data, status: response.status };
  } catch (error) {
    // Lançar um erro sanitizado para que a camada de UI mostre uma mensagem apropriada
    throw new Error(error.message || "Erro na requisição");
  }
}

// API object com métodos estilo axios
const api = {
  async get(endpoint, config = {}) {
    const url = `${API_URL}${endpoint}`;
    const params = config.params
      ? new URLSearchParams(config.params).toString()
      : "";
    const fullUrl = params ? `${url}?${params}` : url;

    return fetchWithToken(fullUrl, { method: "GET" });
  },

  async post(endpoint, data = {}, config = {}) {
    const url = `${API_URL}${endpoint}`;

    return fetchWithToken(url, {
      method: "POST",
      body: JSON.stringify(data),
      ...config,
    });
  },

  async patch(endpoint, data = {}, config = {}) {
    const url = `${API_URL}${endpoint}`;

    return fetchWithToken(url, {
      method: "PATCH",
      body: JSON.stringify(data),
      ...config,
    });
  },

  async delete(endpoint, config = {}) {
    const url = `${API_URL}${endpoint}`;

    return fetchWithToken(url, { method: "DELETE", ...config });
  },
};

export default api;
