import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [scenario, setScenario] = useState('admin');

  const user = React.useMemo(() => {
    switch (scenario) {
      case 'admin':
        return { name: "Alex", role: "admin", status: "active" };
      case 'suspended':
        return { name: "Jordan", role: "user", status: "suspended" };
      default:
        return { name: "Taylor", role: "user", status: "active" };
    }
  }, [scenario]);

  return (
    <UserContext.Provider value={{ user, scenario, setScenario }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
