import { useState } from "react";
import LoginForm from "./LoginForm";
import Welcome from "./Welcome";
import "./style.css";

function App() {
  const [user, setUser] = useState<string | null>(null);

  return user ? (
    <Welcome name={user} onLogout={() => setUser(null)} />
  ) : (
    <LoginForm onLogin={setUser} />
  );
}

export default App;