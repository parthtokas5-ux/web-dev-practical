import React, { createContext, useContext } from "react";

const UserContext = createContext(null);

function App() {
  const userData = {
    name: "Mitthu",
    age: 20,
  };

  return (
    <UserContext.Provider value={userData}>
      <div style={{ textAlign: "center" }}>
        <h1>Parent Component</h1>
        <Child />
      </div>
    </UserContext.Provider>
  );
}

function Child() {
  return (
    <div>
      <h2>Child Component</h2>
      <GrandChild />
    </div>
  );
}

function GrandChild() {
  const user = useContext(UserContext);

  if (!user) return null;

  return (
    <div>
      <h3>GrandChild Component</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default App;

