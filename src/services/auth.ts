import { loginRequest } from "./api";

export async function login(email: string, password: string) {
  const { data } = await loginRequest(email, password);
  return data;
}
  