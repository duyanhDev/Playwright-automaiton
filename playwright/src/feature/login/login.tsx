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

  const navigate = useNavigate();

  const authLogin = () => {
    const accounts: User[] = [
      { user_name: "duyanh22211", password: "duyanh123" },
      { user_name: "demo", password: "Demo@123" },
    ];
    const account = accounts.find(
      (item) =>
        item.user_name === form.user_name && item.password === form.password,
    );

    if (!account) {
      alert("Tài khoản hoặc mật khẩu không chính xác");
      return;
    }
    localStorage.setItem("userName", account.user_name);
    alert("Đăng nhập thành công");
    navigate("/dashboard", { replace: true });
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
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Your password
              </label>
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
                type="password"
                id="password"
                className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body [&::-ms-reveal]:hidden"
                placeholder="•••••••••"
                required
              />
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
