import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "../contexts/authContext";

// Componente de teste para usar o hook useAuth
function TestComponent() {
  const { isAuthenticated, token, login, logout, loading } = useAuth();

  return (
    <div>
      <p>Loading: {loading ? "true" : "false"}</p>
      <p>Authenticated: {isAuthenticated ? "true" : "false"}</p>
      <p>Token: {token || "null"}</p>
      <button onClick={() => login("test-token")}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe("AuthProvider", () => {
    it("deve renderizar os filhos corretamente", () => {
      render(
        <AuthProvider>
          <div>Conteúdo de teste</div>
        </AuthProvider>
      );

      expect(screen.getByText("Conteúdo de teste")).toBeInTheDocument();
    });

    it("deve inicializar com isAuthenticated como false", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByText(/Authenticated: false/i)).toBeInTheDocument();
      });
    });

    it("deve inicializar com token como null", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByText(/Token: null/i)).toBeInTheDocument();
      });
    });

    it("deve inicializar com loading como true e depois false", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByText(/Loading: false/i)).toBeInTheDocument();
      });
    });
  });

  describe("Login", () => {
    it("deve fazer login com um token válido", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByText(/Token: test-token/i)).toBeInTheDocument();
      });
    });

    it("deve atualizar isAuthenticated para true após o login", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(
          screen.getByText(/Authenticated: true/i)
        ).toBeInTheDocument();
      });
    });

    it("deve salvar o token no localStorage após o login", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(localStorage.getItem("token")).toBe("test-token");
      });
    });
  });

  describe("Logout", () => {
    it("deve fazer logout com sucesso", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Fazer login primeiro
      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(localStorage.getItem("token")).toBe("test-token");
      });

      // Fazer logout
      const logoutButton = screen.getByRole("button", { name: /Logout/i });
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(screen.getByText(/Authenticated: false/i)).toBeInTheDocument();
      });
    });

    it("deve remover o token do localStorage após o logout", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Login
      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(localStorage.getItem("token")).toBe("test-token");
      });

      // Logout
      const logoutButton = screen.getByRole("button", { name: /Logout/i });
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(localStorage.getItem("token")).toBeNull();
      });
    });

    it("deve atualizar isAuthenticated para false após o logout", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Login
      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(
          screen.getByText(/Authenticated: true/i)
        ).toBeInTheDocument();
      });

      // Logout
      const logoutButton = screen.getByRole("button", { name: /Logout/i });
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(
          screen.getByText(/Authenticated: false/i)
        ).toBeInTheDocument();
      });
    });

    it("deve limpar o token após o logout", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Login
      const loginButton = screen.getByRole("button", { name: /Login/i });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByText(/Token: test-token/i)).toBeInTheDocument();
      });

      // Logout
      const logoutButton = screen.getByRole("button", { name: /Logout/i });
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(screen.getByText(/Token: null/i)).toBeInTheDocument();
      });
    });
  });

  describe("Persistência de token", () => {
    it("deve recuperar o token do localStorage ao montar", async () => {
      localStorage.setItem("token", "persisted-token");

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(
          screen.getByText(/Token: persisted-token/i)
        ).toBeInTheDocument();
      });
    });

    it("deve recuperar isAuthenticated como true se houver token no localStorage", async () => {
      localStorage.setItem("token", "persisted-token");

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(
          screen.getByText(/Authenticated: true/i)
        ).toBeInTheDocument();
      });
    });

    it("deve manter isAuthenticated como false se não houver token no localStorage", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(
          screen.getByText(/Authenticated: false/i)
        ).toBeInTheDocument();
      });
    });
  });

  describe("useAuth Hook", () => {
    it("deve lançar um erro se useAuth for usado fora do AuthProvider", () => {
      // Suprimir a mensagem de erro no console
      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      expect(() => {
        render(<TestComponent />);
      }).toThrow("useAuth deve ser usado dentro de AuthProvider");

      consoleError.mockRestore();
    });

    it("deve retornar os valores corretos do contexto", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByText(/Loading: false/i)).toBeInTheDocument();
        expect(screen.getByText(/Authenticated: false/i)).toBeInTheDocument();
        expect(screen.getByText(/Token: null/i)).toBeInTheDocument();
      });
    });

    it("deve fornecer a função login", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      const loginButton = screen.getByRole("button", { name: /Login/i });
      expect(loginButton).toBeInTheDocument();
    });

    it("deve fornecer a função logout", async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      const logoutButton = screen.getByRole("button", { name: /Logout/i });
      expect(logoutButton).toBeInTheDocument();
    });
  });
});
