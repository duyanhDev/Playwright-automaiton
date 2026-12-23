import { Routes, Route } from "react-router";
import MainLayout from "./MainLayout";
import Login from "./feature/login/login";
import Dashboard from "./feature/dashboard/dashboard";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={null} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
