import {
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateDiscussion from "./pages/CreateDiscussion";
import DiscussionDetails from "./pages/DiscussionDetails";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/create"
        element={<CreateDiscussion />}
      />

      <Route
        path="/discussion/:id"
        element={<DiscussionDetails />}
      />

    </Routes>
  );
}

export default App;