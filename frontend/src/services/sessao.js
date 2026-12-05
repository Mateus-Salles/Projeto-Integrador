const CHAVE_TOKEN = "token";
const CHAVE_USUARIO = "usuario";

export function salvarSessao(token, usuario) {
  localStorage.setItem(CHAVE_TOKEN, token);
  localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
}

export function pegarToken() {
  return localStorage.getItem(CHAVE_TOKEN);
}

export function pegarUsuario() {
  const texto = localStorage.getItem(CHAVE_USUARIO);
  return texto ? JSON.parse(texto) : null;
}

export function estaLogado() {
  return pegarToken() !== null;
}

export function limparSessao() {
  localStorage.removeItem(CHAVE_TOKEN);
  localStorage.removeItem(CHAVE_USUARIO);
}