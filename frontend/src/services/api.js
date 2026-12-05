import { pegarToken } from "./sessao";

const URL_API = "http://localhost:3000/v1";

export async function requisicao(caminho, metodo = "GET", corpo) {
  const opcoes = {
    method: metodo,
    headers: { "Content-Type": "application/json" },
  };

  const token = pegarToken();
  if (token) {
    opcoes.headers.Authorization = `Bearer ${token}`;
  }

  if (corpo) {
    opcoes.body = JSON.stringify(corpo);
  }

  const resposta = await fetch(URL_API + caminho, opcoes);

  if (resposta.status === 204) {
    return null;
  }

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.erro || "Erro na requisição");
  }

  return dados;
}