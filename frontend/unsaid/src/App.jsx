import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateSession from "./pages/CreateSession";
import JoinSession from "./pages/JoinSession";
import PerspectiveForm from "./pages/PerspectiveForm";
import SessionDetails from "./pages/SessionDetails";
import Perspective from "./pages/Perspective";
import Chat from "./pages/Chat";
import Understanding from "./pages/Understanding";
function App() {
  return (
    <Routes>
     

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route
    path="/session/:sessionId"
    element={<SessionDetails />}
/>
      <Route 
path="/join-session" 
element={<JoinSession/>}
/>
      <Route 
path="/create-session" 
element={<CreateSession/>}
/>

<Route
    path="/session/:sessionId/chat"
    element={<Chat />}
/>
<Route
    path="/session/:sessionId/perspective"
    element={<PerspectiveForm />}
/>
<Route
    path="/session/:sessionId/perspective/saved"
    element={<Perspective />}
/>

<Route
    path="/session/:sessionId/understanding"
    element={<Understanding />}
/>
    </Routes>
    
  );
}

export default App;