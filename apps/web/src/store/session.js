const TOKEN_KEY = "shopgood.token";
const USER_KEY = "shopgood.user";

export function getStoredToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  const value = window.localStorage.getItem(USER_KEY);
  return value ? JSON.parse(value) : null;
}

export function persistSession(session) {
  window.localStorage.setItem(TOKEN_KEY, session.token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function clearSession() {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}
