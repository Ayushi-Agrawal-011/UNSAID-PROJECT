import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateSession from "./pages/CreateSession";
import JoinSession from "./pages/JoinSession";
function App() {
  return (
    <Routes>
     

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route 
path="/join-session" 
element={<JoinSession/>}
/>
      <Route 
path="/create-session" 
element={<CreateSession/>}
/>
    </Routes>
  );
}

export default App;