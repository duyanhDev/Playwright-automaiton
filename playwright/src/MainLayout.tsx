import { Outlet } from "react-router";
import Header from "./feature/header/header";

function MainLayout() {
  return (
    <>
      <Header />
      <div>
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default MainLayout;
