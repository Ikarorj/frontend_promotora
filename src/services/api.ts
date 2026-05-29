import axios from "axios";

const api =
  axios.create({

    baseURL:
      import.meta.env
        .VITE_API_URL,
  });

export async function loginRequest(
  email: string,
  password: string
) {

  const response =
    await api.post(
      "/login",
      {
        email,
        password,
      }
    );

  return response.data;
}

