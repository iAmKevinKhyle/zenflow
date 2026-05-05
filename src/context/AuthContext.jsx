import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext();
import { jwtDecode } from "jwt-decode";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      if (storedUser && token) {
        // todo: implement refresh token
        // const decoded = jwtDecode(token);     
        // if (decoded.exp * 1000 < Date.now()) {
        //   logout();
        // } else {
        //   setUser(storedUser);
        // }
        
        setUser(storedUser);
      }
    } catch (err) {
      console.error("Invalid token or user in localStorage");
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  const loginContext = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const userRole = user?.role;

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole: userRole,
        loginContext,
        logout,
        loading,
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
