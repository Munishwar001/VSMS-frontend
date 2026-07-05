import { Client, clearToken, setToken } from "./abstract";

export class AuthClient extends Client {
	constructor(url: string) {
		super(url);
	}

	async login(email: string, password: string) {
		const response = await this.request("POST", "/auth/login", {
			data: { email, password },
		});
		const { token, user } = response.data as { token: string; user: User };
		setToken(token);
		return user;
	}

	async getSession() {
		const response = await this.request("GET", "/auth/me");
		return response.data as User;
	}

	logout() {
		clearToken();
	}
}
