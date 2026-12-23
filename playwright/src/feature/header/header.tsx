import { Link, useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("userName");

  const logOut = () => {
    localStorage.removeItem("userName");
    navigate("/login", { replace: true });
  };
  return (
    <div>
      <header>
        <nav className="bg-neutral-primary-soft border-default px-4 lg:px-6 py-2.5">
          <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
            <a href="https://flowbite.com" className="flex items-center">
              <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
                Duy Anh
              </span>
            </a>
            <div className="flex gap-4 items-center lg:order-2">
              {user ? (
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-brand text-white text-sm font-semibold uppercase"
                  >
                    {user.charAt(0)}
                  </span>
                  <span
                    title={user}
                    className="max-w-24 sm:max-w-40 truncate text-sm font-medium text-heading"
                  >
                    {user}
                  </span>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-heading hover:bg-neutral-secondary-soft focus:ring-4 focus:ring-neutral-quaternary font-medium rounded-base text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-hidden"
                >
                  Log in
                </Link>
              )}
              {user && (
                <button
                  type="button"
                  onClick={logOut}
                  className="text-heading border border-default hover:bg-neutral-secondary-soft focus:ring-4 focus:ring-neutral-quaternary font-medium rounded-base text-sm px-4 py-2 whitespace-nowrap cursor-pointer transition-colors focus:outline-hidden"
                >
                  Đăng xuất
                </button>
              )}
              <button
                data-collapse-toggle="mobile-menu-2"
                type="button"
                className="inline-flex items-center p-2 ml-1 text-sm text-body rounded-base lg:hidden hover:bg-neutral-tertiary focus:outline-hidden focus:ring-2 focus:ring-neutral-quaternary"
                aria-controls="mobile-menu-2"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="2"
                    d="M5 7h14M5 12h14M5 17h14"
                  />
                </svg>
                <svg
                  className="hidden w-6 h-6"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18 17.94 6M18 18 6.06 6"
                  />
                </svg>
              </button>
            </div>
            <div
              className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
              id="mobile-menu-2"
            >
              <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-white rounded-sm bg-brand lg:bg-transparent lg:text-fg-brand lg:p-0 dark:text-white"
                    aria-current="page"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-heading border-b border-default hover:bg-neutral-secondary-soft lg:hover:bg-transparent lg:border-0 lg:hover:text-fg-brand lg:p-0 dark:hover:text-white lg:dark:hover:bg-transparent"
                  >
                    Company
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-heading border-b border-default hover:bg-neutral-secondary-soft lg:hover:bg-transparent lg:border-0 lg:hover:text-fg-brand lg:p-0 dark:hover:text-white lg:dark:hover:bg-transparent"
                  >
                    Marketplace
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-heading border-b border-default hover:bg-neutral-secondary-soft lg:hover:bg-transparent lg:border-0 lg:hover:text-fg-brand lg:p-0 dark:hover:text-white lg:dark:hover:bg-transparent"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-heading border-b border-default hover:bg-neutral-secondary-soft lg:hover:bg-transparent lg:border-0 lg:hover:text-fg-brand lg:p-0 dark:hover:text-white lg:dark:hover:bg-transparent"
                  >
                    Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 pr-4 pl-3 text-heading border-b border-default hover:bg-neutral-secondary-soft lg:hover:bg-transparent lg:border-0 lg:hover:text-fg-brand lg:p-0 dark:hover:text-white lg:dark:hover:bg-transparent"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Header;
