import React from "react";
import mainImg from "../images/main.jpg";

function TopMain() {
  return (
    <div
      className="w-full h-[527px] bg-no-repeat bg-cover"
      style={{
        backgroundImage: `url(${mainImg})`,
        backgroundRepeat: "no-repeat",
        width: "100%",
        height: "527px",
        backgroundSize: "cover",
      }}
    >
      <div className="max-w-[1134px] m-auto pt-[162px]">
        <p>LEANGROUP - тубы и этикетки</p>
        <h1 className="font-semibold text-[32px]">Ламинатные тубы</h1>
        <p className="w-[582px] pt-[17px] font-semibold text-gray-400">
          Используются для производства зубных паст. Широко применяются в
          сегменте косметики, пищевой индустрии, парафармацевтике, бытовой химии
          и DIY (Do-it-Yourself).
        </p>
        <button className="py-[5px] px-[20px] rounded border-none bg-amber-500 text-white mt-[16px]">
          Каталог
        </button>
      </div>
    </div>
  );
}

export default TopMain;
