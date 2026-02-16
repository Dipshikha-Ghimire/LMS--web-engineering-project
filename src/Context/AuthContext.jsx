import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const login = (email, _password) => {
    // keep parameter to preserve API shape in case it's used elsewhere
    void _password;
    // Dummy login logic
    const role = email.includes("teacher") ? "teacher" : "student";

    const loggedUser = { email, role };
    setUser(loggedUser);

    if (role === "teacher") navigate("/teacher-dashboard");
    else navigate("/student-dashboard");
  };

  const signup = (data) => {
    setUser(data);
    data.role === "teacher"
      ? navigate("/teacher-dashboard")
      : navigate("/student-dashboard");
  };

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};