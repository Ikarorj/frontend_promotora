import { renderHook, act } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../contexts/authContext";
import { useLoginViewModel } from "../viewModels/useLoginViewModel";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <AuthProvider>{children}</AuthProvider>
  </BrowserRouter>
);

describe("useLoginViewModel", () => {
  test("deve iniciar com valores vazios", () => {
    const { result } = renderHook(
      () => useLoginViewModel(),
      { wrapper }
    );

    expect(result.current.email).toBe("");
    expect(result.current.password).toBe("");
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe("");
  });

  test("deve aceitar email", () => {
    const { result } = renderHook(
      () => useLoginViewModel(),
      { wrapper }
    );

    act(() => {
      result.current.handleEmailChange("user@example.com");
    });

    expect(result.current.email).toBe("user@example.com");
  });

  test("deve atualizar senha", () => {
    const { result } = renderHook(
      () => useLoginViewModel(),
      { wrapper }
    );

    act(() => {
      result.current.handlePasswordChange("Admin@123");
    });

    expect(result.current.password).toBe("Admin@123");
  });

  test("deve exibir erro para email inválido", async () => {
    const { result } = renderHook(
      () => useLoginViewModel(),
      { wrapper }
    );

    act(() => {
      result.current.handleEmailChange("invalid-email");
      result.current.handlePasswordChange("Admin@123");
    });

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(result.current.error).toBeTruthy();
  });
});
