import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export function ProtectedRoute({
  children,
}: ProtectedRouteProps) {

  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "1.2rem",
        color: "#666",
      }}>
        Carregando...
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log("🔒 Usuário não autenticado");
    return <Navigate to="/" replace />;
  }

  console.log("✅ Usuário autenticado");

  return children;
}