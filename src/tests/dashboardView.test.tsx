import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { DashboardView } from "../views/dashboardView";
import { AuthProvider } from "../contexts/authContext";

// Mock para react-router-dom
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("DashboardView", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("deve renderizar o dashboard com o título correto", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const heading = screen.getByRole("heading", { name: /Dashboard/i });
    expect(heading).toBeInTheDocument();
  });

  it("deve renderizar a mensagem de boas-vindas", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const welcomeText = screen.getByText(/Bem-vindo!/i);
    expect(welcomeText).toBeInTheDocument();
  });

  it("deve renderizar o texto de autenticação bem-sucedida", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const authText = screen.getByText(
      /Você está autenticado e acessou a área restrita com sucesso/i
    );
    expect(authText).toBeInTheDocument();
  });

  it("deve renderizar o botão de sair", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /Sair/i });
    expect(logoutButton).toBeInTheDocument();
  });

  it("deve chamar logout e navegar quando o botão de sair é clicado", () => {
    const { useNavigate } = require("react-router-dom");
    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    // Configurar token no localStorage
    localStorage.setItem("token", "test-token");

    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /Sair/i });
    fireEvent.click(logoutButton);

    // Verificar se o token foi removido do localStorage
    expect(localStorage.getItem("token")).toBeNull();

    // Verificar se navigate foi chamado com "/"
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  it("deve remover o token do localStorage ao fazer logout", () => {
    const { useNavigate } = require("react-router-dom");
    useNavigate.mockReturnValue(jest.fn());

    localStorage.setItem("token", "test-token");

    render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /Sair/i });
    fireEvent.click(logoutButton);

    expect(localStorage.getItem("token")).toBeNull();
  });

  it("deve possuir a classe CSS 'dashboard-container'", () => {
    const { container } = render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const dashboardContainer = container.querySelector(".dashboard-container");
    expect(dashboardContainer).toBeInTheDocument();
  });

  it("deve possuir o header com a classe 'dashboard-header'", () => {
    const { container } = render(
      <BrowserRouter>
        <AuthProvider>
          <DashboardView />
        </AuthProvider>
      </BrowserRouter>
    );

    const dashboardHeader = container.querySelector(".dashboard-header");
    expect(dashboardHeader).toBeInTheDocument();
  });
});
