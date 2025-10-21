import React from "react";

import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";

const RootLayout = () => {
  return (
    <>
      <Navbar />
      <main className="container h-full max-h-(--container-max-height) mx-auto">
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
