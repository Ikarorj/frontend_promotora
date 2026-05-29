import { render, screen } from "@testing-library/react";
import { AppRoutes } from "../routes/appRoutes";

describe("AppRoutes", () => {
  test("deve renderizar LoginView na rota inicial", () => {
    render(<AppRoutes />);

    expect(screen.getByText("Bem-vindo")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("seu@exemplo.com")).toBeInTheDocument();
  });
});