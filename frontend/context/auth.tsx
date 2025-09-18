"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { api, setAuthToken } from "@/lib/api";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({} as any);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const u = typeof window !== "undefined" ? localStorage.getItem("user") : null;
    if (t) {
      setTokenState(t);
      setAuthToken(t);
    }
    if (u) setUser(JSON.parse(u));
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    const access = res.data?.access_token as string;
    if (!access) throw new Error("Sem token na resposta");

    setTokenState(access);
    setAuthToken(access);
    localStorage.setItem("token", access);

    // opcional: buscar dados do usuário logado
    const me = await api.get<User>("/users/me").catch(() => null);
    if (me?.data) {
      setUser(me.data);
      localStorage.setItem("user", JSON.stringify(me.data));
    } else {
      // se não existir /users/me, podemos decodificar o token ou guardar minimamente o email
      setUser({ id: "unknown", name: "Usuário", email });
      localStorage.setItem("user", JSON.stringify({ id: "unknown", name: "Usuário", email }));
    }
  };

  const register = async (name: string, email: string, password: string) => {
    await api.post("/users", { name, email, password });
    // após cadastro, já fazer login
    await login(email, password);
  };

  const logout = () => {
    setUser(null);
    setTokenState(null);
    setAuthToken(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
