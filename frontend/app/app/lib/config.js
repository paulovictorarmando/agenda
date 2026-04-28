// Configuration for the application
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export const API_ENDPOINTS = {
  // Auth
  LOGIN: "/auth/login/",
  REFRESH: "/auth/refresh/",

  // Users
  REGISTER: "/users/register/",
  ME: "/users/me/",
  USERS: "/users/",
  USER: (id) => `/users/${id}/`,

  // Contacts
  CONTACTS: "/contactos/",
  CONTACT: (id) => `/contactos/${id}/`,
  CONTACTS_SEARCH: "/contactos/search/",
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "agenda_access_token",
  REFRESH_TOKEN: "agenda_refresh_token",
  USER: "agenda_user",
  THEME: "agenda_theme",
};

export const TOKEN_EXPIRY = {
  ACCESS: 15 * 60 * 1000, // 15 minutes in ms
  REFRESH: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
};
