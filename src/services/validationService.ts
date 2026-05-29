export function formatCpf(
  value: string
): string {
  return value
    .replace(/\D/g, "")
    .replace(
      /(\d{3})(\d)/,
      "$1.$2"
    )
    .replace(
      /(\d{3})(\d)/,
      "$1.$2"
    )
    .replace(
      /(\d{3})(\d{1,2})$/,
      "$1-$2"
    )
    .slice(0, 14);
}

export function validateCpf(
  cpf: string
): boolean {
  // Remove formatação
  const cleanCpf = cpf
    .replace(/\D/g, "");

  // Verifica se tem 11 dígitos
  if (cleanCpf.length !== 11) {
    return false;
  }

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cleanCpf)) {
    return false;
  }

  // Calcula primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += 
      parseInt(cleanCpf[i]) * 
      (10 - i);
  }
  let remainder = sum % 11;
  const firstDigit = 
    remainder < 2 ? 0 : 11 - remainder;

  // Calcula segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += 
      parseInt(cleanCpf[i]) * 
      (11 - i);
  }
  remainder = sum % 11;
  const secondDigit = 
    remainder < 2 ? 0 : 11 - remainder;

  // Verifica se os dígitos conferem
  return (
    parseInt(cleanCpf[9]) === firstDigit &&
    parseInt(cleanCpf[10]) === secondDigit
  );
}

export function validatePassword(
  password: string
): boolean {
  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  return strongPasswordRegex
    .test(password);
}

export function getPasswordErrors(
  password: string
): string[] {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push(
      "Mínimo de 8 caracteres"
    );
  }

  if (!/[a-z]/.test(password)) {
    errors.push(
      "Pelo menos uma letra minúscula"
    );
  }

  if (!/[A-Z]/.test(password)) {
    errors.push(
      "Pelo menos uma letra maiúscula"
    );
  }

  if (!/\d/.test(password)) {
    errors.push(
      "Pelo menos um número"
    );
  }

  if (!/[@$!%*?&]/.test(password)) {
    errors.push(
      "Pelo menos um caractere especial (@$!%*?&)"
    );
  }

  return errors;
}

export function validateEmail(
  email: string
): boolean {
  const re = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;
  return re.test(email);
}