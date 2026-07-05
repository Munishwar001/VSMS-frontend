import { Navigate, Outlet } from "react-router";
import { useAppStore } from "../store";

export default function ProtectedRoute() {
	const user = useAppStore((state) => state.user);
	return user ? <Outlet /> : <Navigate to="/login" replace />;
}
