
import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
// ⚡ à adapter selon ton backend
const API_URL = "http://localhost:5000/api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // éventuellement récupérer profil utilisateur
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    const { data } = await axios.post(`${API_URL}/login`, { email, password });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  const register = async (pseudo: string, email: string, password: string, role: string) => {
    const { data } = await axios.post(`${API_URL}/register`, { pseudo, email, password, role });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

