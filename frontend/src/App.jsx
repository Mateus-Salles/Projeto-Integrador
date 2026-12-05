import { Routes, Route } from "react-router-dom";
import RotaProtegida from "./components/RotaProtegida";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Projetos from "./pages/Projetos";
import Tarefas from "./pages/Tarefas";
import Usuarios from "./pages/Usuarios";
import Modelos from "./pages/Modelos";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<RotaProtegida />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/tarefas" element={<Tarefas />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/modelos" element={<Modelos />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;