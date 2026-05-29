import {
  formatCpf,
  validateCpf,
  validatePassword,
  getPasswordErrors,
} from "../services/validationService";

describe("validationService", () => {

  describe("formatCpf", () => {

    test("deve formatar CPF corretamente", () => {
      const result = formatCpf("12345678909");
      expect(result).toBe("123.456.789-09");
    });

    test("deve remover caracteres especiais antes de formatar", () => {
      const result = formatCpf("123.456.789-09");
      expect(result).toBe("123.456.789-09");
    });

    test("deve limitar a 14 caracteres", () => {
      const result = formatCpf("123456789091234");
      expect(result.length).toBe(14);
    });

  });

  describe("validateCpf", () => {

    test("deve validar CPF com formato correto", () => {
      const result = validateCpf("111.444.777-35");
      expect(result).toBe(true);
    });

    test("deve validar CPF sem formatação", () => {
      const result = validateCpf("11144477735");
      expect(result).toBe(true);
    });

    test("deve rejeitar CPF com menos de 11 dígitos", () => {
      const result = validateCpf("111.444.777");
      expect(result).toBe(false);
    });

    test("deve rejeitar CPF com todos os dígitos iguais", () => {
      expect(validateCpf("111.111.111-11")).toBe(false);
      expect(validateCpf("222.222.222-22")).toBe(false);
      expect(validateCpf("000.000.000-00")).toBe(false);
    });

    test("deve rejeitar CPF com dígitos verificadores inválidos", () => {
      const result = validateCpf("111.444.777-36");
      expect(result).toBe(false);
    });

    test("deve rejeitar CPF vazio", () => {
      const result = validateCpf("");
      expect(result).toBe(false);
    });

  });

  describe("validatePassword", () => {

    test("deve validar senha com todos os requisitos", () => {
      const result = validatePassword("Senha@123");
      expect(result).toBe(true);
    });

    test("deve validar outras senhas válidas", () => {
      expect(validatePassword("MyPass123!")).toBe(true);
      expect(validatePassword("Admin@2024")).toBe(true);
      expect(validatePassword("Test$123abc")).toBe(true);
    });

    test("deve rejeitar senha muito curta", () => {
      const result = validatePassword("Pass@1");
      expect(result).toBe(false);
    });

    test("deve rejeitar senha sem minúsculas", () => {
      const result = validatePassword("SENHA@123");
      expect(result).toBe(false);
    });

    test("deve rejeitar senha sem maiúsculas", () => {
      const result = validatePassword("senha@123");
      expect(result).toBe(false);
    });

    test("deve rejeitar senha sem números", () => {
      const result = validatePassword("Senha@abc");
      expect(result).toBe(false);
    });

    test("deve rejeitar senha sem caracteres especiais", () => {
      const result = validatePassword("Senha123");
      expect(result).toBe(false);
    });

  });

  describe("getPasswordErrors", () => {

    test("deve retornar array vazio para senha válida", () => {
      const errors = getPasswordErrors("Senha@123");
      expect(errors.length).toBe(0);
    });

    test("deve informar quando senha é muito curta", () => {
      const errors = getPasswordErrors("Pass@1");
      expect(errors).toContain("Mínimo de 8 caracteres");
    });

    test("deve informar quando faltam minúsculas", () => {
      const errors = getPasswordErrors("SENHA@123");
      expect(errors).toContain("Pelo menos uma letra minúscula");
    });

    test("deve informar quando faltam maiúsculas", () => {
      const errors = getPasswordErrors("senha@123");
      expect(errors).toContain("Pelo menos uma letra maiúscula");
    });

    test("deve informar quando faltam números", () => {
      const errors = getPasswordErrors("Senha@abc");
      expect(errors).toContain("Pelo menos um número");
    });

    test("deve informar quando faltam caracteres especiais", () => {
      const errors = getPasswordErrors("Senha123");
      expect(errors).toContain("Pelo menos um caractere especial (@$!%*?&)");
    });

  });

});
