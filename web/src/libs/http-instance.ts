import axios from "axios";

import { queryClient } from "@/libs/query-client";
import {
  AuthenticationError,
  AuthorizationError,
  UnexpectedError,
} from "@/models/error-model";

export const API_URL = window.API_URL || import.meta.env.VITE_API_URL;
const SESSION_QUERY_KEY = "session";

export const httpInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

let refreshPromise: Promise<unknown> | undefined;

httpInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403) {
      throw new AuthorizationError();
    }

    if (error.response?.status !== 401) {
      throw new UnexpectedError();
    }

    if (error.config?.url === "/session/login") {
      throw new AuthenticationError();
    }

    if (error.config?.url === "/session/refresh") {
      throw new AuthenticationError();
    }

    refreshPromise ??= httpInstance.put("/session/refresh").finally(() => {
      refreshPromise = undefined;
    });

    try {
      await refreshPromise;
      return httpInstance(error.config);
    } catch (refreshError) {
      if (refreshError instanceof AuthenticationError) {
        queryClient.removeQueries({
          queryKey: [SESSION_QUERY_KEY],
          predicate: (query) => query.state.fetchStatus !== "fetching",
        });
      }
      throw refreshError;
    }
  },
);
