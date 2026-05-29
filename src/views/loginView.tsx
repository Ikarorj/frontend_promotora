import { useLoginViewModel } from "../viewModels/useLoginViewModel";
import "../styles/auth.css";

export function LoginView() {

  const {
    email,
    password,
    passwordErrors,
    loading,
    error,
    success,
    handleEmailChange,
    handlePasswordChange,
    handleLogin,
    handleForgotPassword,
    showRecovery,
    recoveryEmail,
    setRecoveryEmail,
    recoveryMessage,
    handleCloseRecovery,
    handleSendRecovery,
    recoveryLoading,
  } = useLoginViewModel();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Bem-vindo</h1>
        <p>Faça login para acessar sua conta</p>

        {error && (
          <div className="error-message">{error}</div>
        )}

        {success && (
          <div className="success-message">{success}</div>
        )}

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="seu@exemplo.com"
            value={email}
            onChange={(event) =>
              handleEmailChange(event.target.value)
            }
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Senha forte"
            value={password}
            onChange={(event) =>
              handlePasswordChange(event.target.value)
            }
            disabled={loading}
          />
          {password && passwordErrors.length > 0 && (
            <ul className="password-errors">
              {passwordErrors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="button-group">
          <button
            onClick={handleLogin}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Carregando..." : "Entrar"}
          </button>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="btn-secondary"
          >
            Esqueci minha senha
          </button>
        </div>
      </div>

      {showRecovery && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Recuperar Senha</h2>
            <p style={{ color: "#666", marginBottom: "1rem", fontSize: "0.9rem" }}>
              Digite seu e-mail para receber as instruções de recuperação de senha.
            </p>

            <div className="form-group">
              <label htmlFor="recovery-email">E-mail</label>
              <input
                id="recovery-email"
                type="email"
                placeholder="seu@exemplo.com"
                value={recoveryEmail}
                onChange={(e) =>
                  setRecoveryEmail(e.target.value)
                }
                disabled={recoveryLoading}
              />
            </div>

            {recoveryMessage && (
              <div
                className={
                  recoveryMessage.includes("instruções")
                    ? "success-message"
                    : "error-message"
                }
                style={{ marginBottom: "1rem" }}
              >
                {recoveryMessage}
              </div>
            )}

            <button
              onClick={handleSendRecovery}
              disabled={recoveryLoading}
              className="btn-primary"
              style={{ marginBottom: "0.5rem" }}
            >
              {recoveryLoading
                ? "Enviando..."
                : "Enviar Recuperação"}
            </button>

            <button
              onClick={handleCloseRecovery}
              className="btn-close"
              aria-label="Fechar"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}