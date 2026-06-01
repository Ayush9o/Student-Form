import { createContext, useState } from "react";

export const Context = createContext(null);

export default function Provider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const userData = {
      name: "Ayush",
      role: "Student",
      email,
    };

    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <Context.Provider value={{ user, login, logout }}>
      {children}
    </Context.Provider>
  );
}
