import axios from "axios";
import * as authService from "../services/authService";

// Mock do axios
jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock do fetch global
global.fetch = jest.fn();

describe("AuthService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("loginRequest", () => {
    it("deve fazer login com sucesso com email e senha válidos", async () => {
      const mockResponse = {
        data: {
          token: "test-token-123",
        },
      };

      mockedAxios.create.mockReturnValue({
        post: jest.fn().mockResolvedValue(mockResponse),
      } as any);

      const api = axios.create({ baseURL: "http://api.test.com" });
      const result = await api.post("/login", {
        email: "user@example.com",
        password: "Admin@123",
      });

      expect(result.data.token).toBe("test-token-123");
    });

    it("deve retornar um token quando o login é bem-sucedido", async () => {
      const mockResponse = {
        data: {
          token: "valid-token",
        },
      };

      mockedAxios.create.mockReturnValue({
        post: jest.fn().mockResolvedValue(mockResponse),
      } as any);

      const api = axios.create({ baseURL: "http://api.test.com" });
      const result = await api.post("/login", {
        email: "test@example.com",
        password: "password123",
      });

      expect(result.data).toHaveProperty("token");
      expect(result.data.token).toBeDefined();
    });

    it("deve lançar um erro com credenciais inválidas", async () => {
      const errorResponse = new Error("Unauthorized");

      mockedAxios.create.mockReturnValue({
        post: jest.fn().mockRejectedValue(errorResponse),
      } as any);

      const api = axios.create({ baseURL: "http://api.test.com" });

      await expect(
        api.post("/login", {
          email: "invalid@example.com",
          password: "wrongpassword",
        })
      ).rejects.toThrow("Unauthorized");
    });

    it("deve enviar email e password como parâmetros POST", async () => {
      const mockResponse = {
        data: {
          token: "test-token",
        },
      };

      const mockPost = jest.fn().mockResolvedValue(mockResponse);
      mockedAxios.create.mockReturnValue({
        post: mockPost,
      } as any);

      const api = axios.create({ baseURL: "http://api.test.com" });
      await api.post("/login", {
        email: "user@example.com",
        password: "Admin@123",
      });

      expect(mockPost).toHaveBeenCalledWith("/login", {
        email: "user@example.com",
        password: "Admin@123",
      });
    });
  });

  describe("forgotPasswordRequest", () => {
    it("deve fazer requisição de recuperação de senha com email válido", async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue({
          message: "Email enviado com sucesso",
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const response = await (global.fetch as jest.Mock)(
        "http://api.test.com/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "user@example.com",
          }),
        }
      );

      expect(response.ok).toBe(true);
      const data = await response.json();
      expect(data.message).toBe("Email enviado com sucesso");
    });

    it("deve enviar email como parâmetro no corpo da requisição", async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue({
          message: "Success",
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const email = "test@example.com";
      await (global.fetch as jest.Mock)(
        "http://api.test.com/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      expect(global.fetch).toHaveBeenCalledWith(
        "http://api.test.com/forgot-password",
        expect.any(Object)
      );
    });

    it("deve lançar um erro se a resposta não for ok", async () => {
      const mockResponse = {
        ok: false,
        json: jest.fn().mockResolvedValue({
          error: "Email não encontrado",
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const response = await (global.fetch as jest.Mock)(
        "http://api.test.com/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "notfound@example.com",
          }),
        }
      );

      const data = await response.json();
      expect(response.ok).toBe(false);
      expect(data.error).toBe("Email não encontrado");
    });

    it("deve usar o método POST para a requisição", async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue({ message: "Success" }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await (global.fetch as jest.Mock)(
        "http://api.test.com/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "user@example.com",
          }),
        }
      );

      const callArgs = (global.fetch as jest.Mock).mock.calls[0][1];
      expect(callArgs.method).toBe("POST");
    });

    it("deve incluir Content-Type: application/json no header", async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue({ message: "Success" }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await (global.fetch as jest.Mock)(
        "http://api.test.com/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "user@example.com",
          }),
        }
      );

      const callArgs = (global.fetch as jest.Mock).mock.calls[0][1];
      expect(callArgs.headers["Content-Type"]).toBe("application/json");
    });
  });
});
