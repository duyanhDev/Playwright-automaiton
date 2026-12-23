import { Routes, Route } from "react-router";
import MainLayout from "./MainLayout";
import Login from "./feature/login/login";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="*" element={<MainLayout />} />
      </Route>
    </Routes>
  );
}

export default App;
