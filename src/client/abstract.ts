import axios, { AxiosError } from "axios";
import type { AxiosInstance, AxiosRequestConfig } from "axios";
import ls from "localstorage-slim";

const TOKEN_KEY = "vsms_token";

export function getToken() {
	return ls.get<string>(TOKEN_KEY);
}

export function setToken(token: string) {
	ls.set(TOKEN_KEY, token);
}

export function clearToken() {
	ls.remove(TOKEN_KEY);
}

export class Client {
	protected url: string;
	protected mainApi: AxiosInstance;

	constructor(url: string) {
		this.url = url;
		this.mainApi = axios.create({
			baseURL: url,
			headers: {
				"Content-Type": "application/json",
			},
		});

		this.mainApi.interceptors.request.use((config) => {
			const token = getToken();
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
			return config;
		});
	}

	async request(
		method: string,
		url: string,
		config?: Omit<AxiosRequestConfig, "url" | "method">
	) {
		try {
			const response = await this.mainApi({
				method,
				url,
				...config,
			});
			return response;
		} catch (error) {
			if (error instanceof AxiosError) {
				if (error.response?.status === 401) {
					clearToken();
					window.location.reload();
				}
				if (
					error.response?.data &&
					typeof error.response.data === "object" &&
					"error" in error.response.data
				) {
					throw new Error(String(error.response.data.error));
				}
			}
			throw error;
		}
	}
}
