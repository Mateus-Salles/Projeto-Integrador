import { Navigate, Outlet } from "react-router-dom";
import { estaLogado } from "../services/sessao";

function RotaProtegida() {
  if (!estaLogado()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default RotaProtegida;