import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { signInWithPopup, signInWithRedirect, getRedirectResult, signOut } from "firebase/auth";
import { auth, googleProvider } from "../services/firebase";
import { authAPI } from "../services/api";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await authAPI.getMe();
      setUser(res.user || res);
    } catch {
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const result = await getRedirectResult(auth);

        if (result?.user) {
          const firebaseToken = await result.user.getIdToken();

          const res = await authAPI.firebaseAuth({
            firebaseToken,
            role: "student"
          });

          localStorage.setItem("token", res.token);
          setUser(res.user);
          toast.success("Welcome " + res.user.name);
        }
      } catch (err) {
        console.error(err);
      }
    };

    handleRedirect();
    fetchProfile();
  }, [fetchProfile]);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });

    localStorage.setItem("token", res.token);
    setUser(res.user);
    toast.success("Welcome back " + res.user.name);

    return res.user;
  };

  const register = async (data) => {
    const res = await authAPI.register(data);

    localStorage.setItem("token", res.token);
    setUser(res.user);
    toast.success("Account created successfully");

    return res.user;
  };

  const loginWithGoogle = async (role = "student") => {
    try {

      const result = await signInWithPopup(auth, googleProvider);

      const firebaseToken = await result.user.getIdToken();

      const res = await authAPI.firebaseAuth({
        firebaseToken: firebaseToken,
        role: role
      });

      localStorage.setItem("token", res.data.token);

      setUser(res.data.user);

      toast.success("Welcome " + res.data.user.name);

      return res.data.user;

    } catch (err) {

      console.error("Google login error:", err);

      toast.error("Google login failed");

      throw err;
    }
  };

  const logout = async () => {
    await signOut(auth).catch(() => {});
    localStorage.removeItem("token");
    setUser(null);
    toast.success("Logged out successfully");
  };

  const value = {
    user,
    loading,
    login,
    register,
    loginWithGoogle,
    logout,
    fetchProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);