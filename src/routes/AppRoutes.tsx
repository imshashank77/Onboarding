import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/login";
import Onboarding from "../pages/onboarding";
import Home from "../pages/home"
import { isAuthenticated } from "../auth";
import type { ReactNode } from "react";

const ProtectedRoute = ({ children }: { children: ReactNode  }) => {
    return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route
                path="/onboarding"
                element={
                    <ProtectedRoute>
                        <Onboarding />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/home"
                element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
}
