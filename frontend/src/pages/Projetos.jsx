import { useEffect, useState } from "react";
import { requisicao } from "../services/api";

function formatarData(data) {
  if (!data) return "";
  const [ano, mes, dia] = data.slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

function Projetos() {
  const [projetos, setProjetos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [status, setStatus] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    const caminho = status ? `/projetos?status=${status}` : "/projetos";

    requisicao(caminho)
      .then((resposta) => setProjetos(resposta.dados))
      .catch((e) => setErro(e.message));
  }, [status]);

  useEffect(() => {
    requisicao("/clientes")
      .then((resposta) => setClientes(resposta.dados))
      .catch((e) => setErro(e.message));
  }, []);

  function nomeDoCliente(id) {
    const cliente = clientes.find((c) => c.id_cliente === id);
    return cliente ? cliente.nome : "-";
  }

  return (
    <div>
      <h1 className="h3 mb-4">Projetos</h1>

      {erro && <div className="alert alert-danger">{erro}</div>}

      <select
        className="form-select mb-3"
        style={{ maxWidth: 250 }}
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Todos os status</option>
        <option value="andamento">Em andamento</option>
        <option value="concluido">Concluído</option>
        <option value="cancelado">Cancelado</option>
      </select>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Cliente</th>
            <th>Início</th>
            <th>Fim</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {projetos.map((projeto) => (
            <tr key={projeto.id_projeto}>
              <td>{projeto.nome}</td>
              <td>{nomeDoCliente(projeto.cliente_id)}</td>
              <td>{formatarData(projeto.data_comeco)}</td>
              <td>{formatarData(projeto.data_final)}</td>
              <td>{projeto.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {projetos.length === 0 && <p>Nenhum projeto encontrado.</p>}
    </div>
  );
}

export default Projetos;
