import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL,
});

export async function loginRequest(
  email: string,
  password: string
) {

  const response =
    await fetch(
      "http://127.0.0.1:3000/login",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        credentials:
          "include",

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

  return response.json();
}

export async function
  forgotPasswordRequest(
    email: string
  ) {

  const response =
    await fetch(

      `${import.meta.env.VITE_API_URL}/forgot-password`,

      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          email,
        }),
      }
    );

  const data =
    await response.json();

  if (!response.ok) {

    throw new Error(
      data.error
    );
  }

  return data;
}