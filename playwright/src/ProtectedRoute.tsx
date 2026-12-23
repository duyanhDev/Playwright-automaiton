import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const user = localStorage.getItem("userName");

  // Chưa đăng nhập thì chuyển về trang đăng nhập
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Đã đăng nhập thì cho phép truy cập
  return <Outlet />;
};

export default ProtectedRoute;
