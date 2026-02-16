import React from "react";
import product from "../images/4.png";

function OurProducts() {
  return (
    <div className="max-w-[1134px] m-auto py-[20px]">
      <h1 className="text-center font-semibold text-[32px] pb-[16px]">
        Наша <span className="text-amber-500">продукция</span>
      </h1>
      <div className="flex justify-center items-center gap-[24px] pb-[20px]">
        <button className="py-[5px] px-[15px] rounded-[20px] text-amber-400 border border-amber-400 hover:cursor-pointer">
          Ламинатные тубы
        </button>
        <button className="py-[5px] px-[15px] rounded-[20px] bg-amber-400 text-white border-amber-400 hover:cursor-pointer">
          Экструзионные тубы
        </button>
        <button className="py-[5px] px-[15px] rounded-[20px] text-amber-400 border border-amber-400 hover:cursor-pointer">
          Другая упаковка
        </button>
      </div>
      <div className="flex gap-[28px] justify-between">
        <img src={product} alt="" className="w-[204px] h-[294px] hover:cursor-pointer" />
        <img src={product} alt="" className="w-[204px] h-[294px] hover:cursor-pointer" />
        <img src={product} alt="" className="w-[204px] h-[294px] hover:cursor-pointer" />
        <img src={product} alt="" className="w-[204px] h-[294px] hover:cursor-pointer" />
        <img src={product} alt="" className="w-[204px] h-[294px] hover:cursor-pointer" />
      </div>
      <button className="text-amber-400 border rounded border-amber-400 py-1.5 px-8 ml-[467px] mt-[40px]">Перейти в каталог</button>
    </div>
  );
}

export default OurProducts;
