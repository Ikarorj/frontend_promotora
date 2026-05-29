import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import {
  LoginView,
} from "../views/loginView";

import {
  DashboardView,
} from "../views/dashboardView";

import {
  ProtectedRoute,
} from "./protectedRoute";

import {
  AuthProvider,
} from "../contexts/authContext";

export function AppRoutes() {

  return (

    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route
            path="/"
            element={
              <LoginView />
            }
          />

          <Route
            path="/dashboard"
            element={

              <ProtectedRoute>

                <DashboardView />

            </ProtectedRoute>
          }
        />

        </Routes>

      </AuthProvider>
    </BrowserRouter>
  );
}