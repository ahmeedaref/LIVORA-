import React from "react";
import NavBar from "../components/NavBar";
import Info from "../components/Info";

function layout({ children }: any) {
  return (
    <>
      <Info />
      <NavBar />
      {children}
    </>
  );
}

export default layout;
