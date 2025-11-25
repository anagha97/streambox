// context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/router";
import {
  loginWithOnlineApi,
  signupWithOnlineApi,
  type AuthUser,
  type AuthResult,
} from "@/services/auth.service";

type AuthResponse = {
  success: boolean;
  message?: string;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<AuthResponse>;
  signup: (email: string, password: string, name: string) => Promise<AuthResponse>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedUser = localStorage.getItem("streambox_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        // ignore bad JSON
      }
    }
    setIsLoading(false);
  }, []);

  const persistUser = (u: AuthUser) => {
    setUser(u);
    if (typeof window !== "undefined") {
      localStorage.setItem("streambox_user", JSON.stringify(u));
    }
  };

  const login = async (email: string, password: string): Promise<AuthResponse> => {
    const result: AuthResult = await loginWithOnlineApi(email, password);

    if (!result.success) {
      return { success: false, message: result.message };
    }

    persistUser(result.user);
    return { success: true };
  };

  const signup = async (
    email: string,
    password: string,
    name: string
  ): Promise<AuthResponse> => {
    const result: AuthResult = await signupWithOnlineApi(name, email, password);

    if (!result.success) {
      return { success: false, message: result.message };
    }

    persistUser(result.user);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("streambox_user");
    }
    router.push("/auth/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
