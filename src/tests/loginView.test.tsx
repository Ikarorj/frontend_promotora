import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../contexts/authContext";
import { LoginView } from "../views/loginView";
import userEvent from "@testing-library/user-event";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <AuthProvider>{children}</AuthProvider>
  </BrowserRouter>
);

describe("LoginView", () => {
  test("deve renderizar formulário de login", () => {
    render(<LoginView />, { wrapper });

    expect(screen.getByText("Bem-vindo")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("seu@exemplo.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Senha forte")).toBeInTheDocument();
    expect(screen.getByText("Entrar")).toBeInTheDocument();
  });

  test("deve permitir digitar email e senha", async () => {
    render(<LoginView />, { wrapper });

    const emailInput = screen.getByPlaceholderText("seu@exemplo.com");
    const passwordInput = screen.getByPlaceholderText("Senha forte");

    await userEvent.type(emailInput, "user@example.com");
    await userEvent.type(passwordInput, "Admin@123");

    expect(emailInput).toHaveValue("user@example.com");
    expect(passwordInput).toHaveValue("Admin@123");
  });
});