import axios, { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;

const nextServer = axios.create({
  //   baseURL: process.env.NEXT_PUBLIC_API_URL,
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export default nextServer;
