import { Navigate, Outlet } from "react-router";

const GuestRoute = () => {
  const user = localStorage.getItem("userName");

  // Đã đăng nhập thì chuyển về trang chủ
  if (user) {
    return <Navigate to="/" replace />;
  }

  // Chưa đăng nhập thì cho phép truy cập
  return <Outlet />;
};

export default GuestRoute;
