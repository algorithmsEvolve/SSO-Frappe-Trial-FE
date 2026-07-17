import { Routes, Route } from "react-router-dom";
import { LoginButton } from "./LoginButton";
import { Callback } from "./Callback";
import { Dashboard } from "./Dashboard";

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LoginButton />} />
        <Route path="/callback" element={<Callback />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
