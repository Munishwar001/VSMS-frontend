import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { AuthClient } from "../client/auth";
import { getToken } from "../client/abstract";

interface AppStoreState {
	user: User | null;
	appLoading: boolean;
	init: () => Promise<void>;
	login: (email: string, password: string) => Promise<void>;
	logout: () => void;
	setAppLoading: (state: boolean) => void;
}

export const createAppStore = (client: AuthClient) => {
	return create<AppStoreState>()(
		immer((set) => ({
			user: null,
			appLoading: false,
			async init() {
				if (!getToken()) return;
				try {
					const user = await client.getSession();
					set((state) => {
						state.user = user;
					});
				} catch {
					client.logout();
				}
			},
			async login(email, password) {
				const user = await client.login(email, password);
				set((state) => {
					state.user = user;
				});
			},
			logout() {
				client.logout();
				set((state) => {
					state.user = null;
				});
			},
			setAppLoading(loading) {
				set((state) => {
					state.appLoading = loading;
				});
			},
		}))
	);
};
