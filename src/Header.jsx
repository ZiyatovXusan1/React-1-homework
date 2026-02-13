import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="shadow-2xl py-2 w-full">
      <div className="flex justify-between max-w-[1200px] m-auto items-center">
        <img
          className="w-[122px] h-[55px]"
          src="https://www.designmantic.com/images/new-theme/logodesign/dm-logo-page-08.png"
          alt=""
        />
        <Link to="/products">
          {" "}
          <h1 className="hover:cursor-pointer hover:text-orange-300">Products</h1>{" "}
        </Link>
        <Link to="/certificates">
          {" "}
          <h1>Certificates</h1>{" "}
        </Link>
        <Link to="/ourgroup">
          {" "}
          <h1>Our Group</h1>{" "}
        </Link>
        <Link to="/news">
          {" "}
          <h1>News</h1>{" "}
        </Link>
        <Link to="/contacts">
          {" "}
          <h1>Contacts</h1>{" "}
        </Link>
      </div>
       
    </div>
  );
}

export default Header;
