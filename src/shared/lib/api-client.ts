import axios from "axios";

import { ENV } from "@/shared/lib/env";
import { tokenStorage } from "./token.storage";

export const apiClient = axios.create({
  baseURL: ENV.API_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});
apiClient.interceptors.request.use(async (config) => {
  const accessToken = await tokenStorage.getAccess();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  async (response) => {
    return response;
  },
  async (error) => {
    return Promise.reject(error);
  },
);
