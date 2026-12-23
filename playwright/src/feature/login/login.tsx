import React, { useState } from "react";
import { useNavigate } from "react-router";

interface User {
  user_name: string;
  password: string;
}
const Login = () => {
  const [form, setForm] = useState<User>({
    user_name: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const authLogin = () => {
    const userName = "duyanh22211";
    const passWord = "duyanh123";

    if (userName !== form.user_name || passWord !== form.password) {
      alert("Tài khoản hoặc mật khẩu không chính xác");
    }
    if (userName === form.user_name && passWord === form.password) {
      localStorage.setItem("userName", userName);
      alert("Đăng nhập thành công");
      navigate("/", { replace: true });
    }
  };
  return (
    <section className="bg-neutral-secondary">
      <div className="flex flex-col items-center justify-center px-4 py-8 mx-auto lg:px-0 sm:py-16 lg:py-24">
        <a
          href="#"
          className="flex items-center mb-6 text-2xl font-semibold text-heading"
        >
          <img
            className="w-8 h-8 mr-2"
            src="./assets/cff98e15caa85e171af72603.svg"
            alt="logo"
          />
          Flowbite
        </a>
        <div className="w-full bg-neutral-primary-soft rounded-base shadow border border-default md:mt-0 sm:max-w-md p-5 md:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              authLogin();
            }}
          >
            <h5 className="text-xl font-medium text-heading mb-6">
              Login to your account
            </h5>
            <div className="mb-4">
              <label
                htmlFor="user_name"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Your Name
              </label>
              <input
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm((prve) => {
                    return {
                      ...prve,
                      [e.target.name]: e.target.value,
                    };
                  })
                }
                value={form.user_name}
                name="user_name"
                type="user_name"
                id="user_name"
                className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                placeholder="example@company.com"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Your password
              </label>
              <div className="relative">
                <input
                  value={form.password}
                  name="password"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm((prve) => {
                      return {
                        ...prve,
                        [e.target.name]: e.target.value,
                      };
                    })
                  }
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full pl-3 pr-11 py-2.5 shadow-xs placeholder:text-body [&::-ms-reveal]:hidden"
                  placeholder="•••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-body hover:text-heading rounded-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-medium"
                >
                  <svg
                    className="w-5 h-5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    {showPassword && <path d="M4 4l16 16" />}
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between my-6">
              <div className="flex items-center">
                <input
                  id="checkbox-remember"
                  type="checkbox"
                  value=""
                  className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-4 focus:ring-brand-medium"
                />
                <label
                  htmlFor="checkbox-remember"
                  className="ms-2 text-sm text-heading font-medium select-none"
                >
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="text-sm font-medium hover:underline text-fg-brand"
              >
                Forgot password
              </a>
            </div>
            <button
              type="submit"
              className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3"
            >
              Login
            </button>
            <div className="text-sm font-medium text-body">
              Don&apos;t have an account?{" "}
              <a href="#" className="text-fg-brand hover:underline">
                Sign up here
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
