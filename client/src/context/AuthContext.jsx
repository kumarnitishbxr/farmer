import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  clearStoredAuth,
  fetchMyProfile,
  getStoredAuth,
  loginUser,
  persistAuth,
  registerUser,
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredAuth()?.token || "");
  const [user, setUser] = useState(() => getStoredAuth()?.user || null);
  const [authLoading, setAuthLoading] = useState(Boolean(getStoredAuth()?.token));

  useEffect(() => {
    const bootstrapAuth = async () => {
      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const profile = await fetchMyProfile();
        setUser(profile);
        persistAuth({ token, user: profile });
      } catch {
        setToken("");
        setUser(null);
        clearStoredAuth();
      } finally {
        setAuthLoading(false);
      }
    };

    bootstrapAuth();
  }, [token]);

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    setToken(response.token);
    setUser(response.user);
    persistAuth({ token: response.token, user: response.user });
    return response;
  };

  const signup = async (payload) => {
    const response = await registerUser(payload);
    setToken(response.token);
    setUser(response.user);
    persistAuth({ token: response.token, user: response.user });
    return response;
  };

  const logout = () => {
    setToken("");
    setUser(null);
    clearStoredAuth();
  };

  const value = useMemo(
    () => ({
      token,
      user,
      authLoading,
      isAuthenticated: Boolean(token && user),
      login,
      signup,
      logout,
    }),
    [token, user, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
