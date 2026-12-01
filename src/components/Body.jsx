import React from "react";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import Head from "./Head";

const Body = () => {
  const isMenuOpen = useSelector((store) => store.app.isNavOpen);

  return (
    <>
      <Head />
      <div className="flex">
        <Sidebar />
        <div className={`absolute top-21 ${isMenuOpen ? "left-52" : "left-0"} right-0 bottom-0`}>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Body;
