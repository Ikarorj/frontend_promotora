import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginRequest, forgotPasswordRequest } from "../services/authService";
import { useAuth } from "../contexts/authContext";




export function useLoginViewModel() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [passwordErrors] = useState<string[]>([]);

  // ...existing code...
  const [showRecovery, setShowRecovery] =
    useState(false);

  const [recoveryEmail, setRecoveryEmail] =
    useState("");

  const [recoveryMessage, setRecoveryMessage] =
    useState("");

  const [recoveryLoading, setRecoveryLoading] =
    useState(false);

  function handleEmailChange(value: string) {
    setEmail(value);
  }

  function handlePasswordChange(value: string) {
    setPassword(value);
  }

  function handleForgotPassword() {

    setShowRecovery(true);
  }

  function handleCloseRecovery() {

    setShowRecovery(false);

    setRecoveryMessage("");

    setRecoveryEmail("");
  }

  async function
    handleSendRecovery() {

    try {

      setRecoveryLoading(true);

      setRecoveryMessage("");

      await forgotPasswordRequest(
        recoveryEmail
      );

      setRecoveryMessage(
        "Instruções enviadas para o email."
      );

    } catch (error: any) {

      setRecoveryMessage(
        error.message
      );

    } finally {

      setRecoveryLoading(false);
    }
  }

  async function handleLogin() {

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const response =
        await loginRequest(
          email,
          password
        );

      login(response.token);

      setSuccess(
        "Login realizado com sucesso."
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err: any) {
      console.log("❌ Usuário não autenticado");

      if (
        err.response?.status === 401
      ) {

        setError(
          "Email ou senha inválidos."
        );

      } else if (
        err.response?.status === 500
      ) {

        setError(
          "Erro interno do servidor."
        );

      } else {

        setError(
          "Falha na conexão."
        );
      }

    } finally {

      setLoading(false);
    }
  }
  return {

    email,
    password,
    passwordErrors,

    loading,
    error,
    success,

    showRecovery,
    recoveryEmail,
    setRecoveryEmail,
    recoveryMessage,
    recoveryLoading,

    handleEmailChange,
    handlePasswordChange,
    handleLogin,

    handleForgotPassword,
    handleCloseRecovery,
    handleSendRecovery,
  };
}

