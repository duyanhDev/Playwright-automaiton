import { Navigate, Outlet } from "react-router";

const GuestRoute = () => {
  const user = localStorage.getItem("userName");

  // Đã đăng nhập thì chuyển đến dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // Chưa đăng nhập thì cho phép truy cập
  return <Outlet />;
};

export default GuestRoute;
