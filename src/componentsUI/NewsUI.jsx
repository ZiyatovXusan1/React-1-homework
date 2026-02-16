import React from "react";
import News1 from "../images/News 1.png";
import News2 from "../images/News 2.png";
import News3 from "../images/News 3.png";

function NewsUI() {
  return (
    <div className="max-w-[1134px] m-auto py-[30px]">
      <h1 className="text-center font-semibold text-[32px] pb-[16px]">
        Новости
      </h1>
      <div className="flex justify-between">
        <div className="flex flex-col">
          <img src={News1} alt="" />
          <p className="text-[13px] pt-[20px] text-gray-500">28.01.2022</p>
          <h1 className="text-[15px] pt-[3px] font-medium">
            "ЛеанГрупп" серебряный призер EcoVadis!
          </h1>
        </div>
        <div className="flex flex-col">
          <img className="h-[203px]" src={News2} alt="" />
          <p className="text-[13px] pt-[20px] text-gray-500">21.01.2022</p>
          <h1 className="text-[15px] pt-[3px] font-medium">
            "ЛеанГрупп" серебряный призер EcoVadis!
          </h1>
        </div>
        <div className="flex flex-col">
          <img className="h-[203px]" src={News3} alt="" />
          <p className="text-[13px] pt-[20px] text-gray-500">28.01.2022</p>
          <h1 className="text-[15px] pt-[3px] font-medium">
            Туба, как вид упаковки!
          </h1>
        </div>
      </div>
      <div className="m-auto flex items-center justify-center">
        <button className="text-amber-400 border rounded border-amber-400 py-1.5 px-8  mt-[40px]">
          Все новости
        </button>
      </div>
    </div>
  );
}

export default NewsUI;
