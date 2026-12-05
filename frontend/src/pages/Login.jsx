import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requisicao } from "../services/api";
import { salvarSessao } from "../services/sessao";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function entrar(evento) {
    evento.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const resposta = await requisicao("/auth/login", "POST", { email, senha });
      salvarSessao(resposta.token, resposta.usuario);
      navigate("/");
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h1 className="h3 mb-4 text-center">Entrar no sistema</h1>

      {erro && <div className="alert alert-danger">{erro}</div>}

      <form onSubmit={entrar}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">E-mail</label>
          <input
            id="email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="senha" className="form-label">Senha</label>
          <input
            id="senha"
            type="password"
            className="form-control"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}

export default Login;