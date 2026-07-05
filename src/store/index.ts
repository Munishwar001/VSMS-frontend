import { createAppStore } from "./app-store";
import { AuthClient } from "../client/auth";
import { AppConfig } from "../config";

export const authClient = new AuthClient(AppConfig.backendURL);
export const useAppStore = createAppStore(authClient);
