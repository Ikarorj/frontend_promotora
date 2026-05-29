import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext";
import "../styles/auth.css";

export function DashboardView() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleSignOut() {
    logout();
    console.log("✅ Usuário desconectado");
    navigate("/");
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleSignOut} className="btn-logout">
          Sair
        </button>
      </div>

      <div className="dashboard-body">
        <div className="dashboard-card">
          <h2>Bem-vindo!</h2>
          <p>Você está autenticado e acessou a área restrita com sucesso.</p>
          <p style={{ fontSize: "0.9rem", color: "#999" }}>
            Sua sessão está segura. Clique em "Sair" para encerrar.
          </p>
        </div>
      </div>
    </div>
  );
}
