import React from "react";
import { Link } from "react-router-dom";

function Certificates() {
  return (
    <div className="max-w-[1200px] m-auto pt-5">
      {" "}
      <button className="py-3 px-8 text-2xl text-blue-500 rounded bg-amber-400">
        <Link to="/products">Products</Link>
      </button>
    </div>
  );
}

export default Certificates;
