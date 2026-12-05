import { useEffect, useState } from "react";
import { requisicao } from "../services/api";
import { pegarUsuario } from "../services/sessao";

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [erro, setErro] = useState("");
  const [atualizar, setAtualizar] = useState(0);

  const ehAdmin = pegarUsuario()?.nivel_acesso === "administrador";

  useEffect(() => {
    requisicao("/clientes")
      .then((resposta) => setClientes(resposta.dados))
      .catch((e) => setErro(e.message));
  }, [atualizar]);

  function carregarClientes() {
    setAtualizar(atualizar + 1);
  }

  async function cadastrar(evento) {
    evento.preventDefault();
    setErro("");

    try {
      await requisicao("/clientes", "POST", { nome, contato });
      setNome("");
      setContato("");
      carregarClientes();
    } catch (e) {
      setErro(e.message);
    }
  }

  async function trocarStatus(cliente) {
    const novoStatus = cliente.status === "ativa" ? "inativa" : "ativa";

    try {
      await requisicao(`/clientes/${cliente.id_cliente}/status`, "PATCH", { status: novoStatus });
      carregarClientes();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <div>
      <h1 className="h3 mb-4">Clientes</h1>

      {erro && <div className="alert alert-danger">{erro}</div>}

      {ehAdmin && (
        <form onSubmit={cadastrar} className="row g-2 mb-4">
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Contato"
              value={contato}
              onChange={(e) => setContato(e.target.value)}
              required
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Cadastrar</button>
          </div>
        </form>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            {ehAdmin && <th>Contato</th>}
            <th>Status</th>
            {ehAdmin && <th></th>}
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.id_cliente}>
              <td>{cliente.nome}</td>
              {ehAdmin && <td>{cliente.contato}</td>}
              <td>{cliente.status}</td>
              {ehAdmin && (
                <td>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => trocarStatus(cliente)}>
                    {cliente.status === "ativa" ? "Inativar" : "Ativar"}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {clientes.length === 0 && <p>Nenhum cliente encontrado.</p>}
    </div>
  );
}

export default Clientes;
