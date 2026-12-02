import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";

const Layout = () => {
  return (
    <div className="max-w-full">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
