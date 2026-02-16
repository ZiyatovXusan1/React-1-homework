import React from "react";
import inputImg from "../images/inputImg.jpg";
import { Phone, User } from "lucide-react";

function Information() {
  return (
    <div
      className="w-full h-[527px] bg-no-repeat bg-cover my-[40px] "
      style={{
        backgroundImage: `url(${inputImg})`,
        backgroundRepeat: "no-repeat",
        width: "100%",
        height: "376px",
        backgroundSize: "cover",
      }}
    >
      <div className="max-w-[1134px] m-auto py-[40px]">
        <h1 className="font-semibold text-[32px] pb-[16px]">
          Получить подробную <span className="text-amber-400">информацию</span>
        </h1>
        <p className="w-[400px] text-[15px] text-gray-500">
          Просто заполните форму, наш менеджер свяжется с вами в ближайшее время
        </p>
        <div className="w-[446px] flex pt-[25px] gap-[12px]">
          <div className="relative w-full">
            <User
              className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500"
              size={20}
            />

            <input
              type="text"
              placeholder="Ваше имя"
              className="w-full h-14 pl-10 pr-4 border border-gray-300 rounded-lg outline-none"
            />
          </div>
          <div className="relative w-full">
            <Phone
              className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500"
              size={20}
            />

            <input
              type="text"
              placeholder="+375 (29) 0000000"
              className="w-full h-14 pl-10 pr-4 border border-gray-300 rounded-lg outline-none"
            />
          </div>
        </div>
        <textarea
          placeholder="Комментарий"
          className="w-[446px] resize-y mt-[12px] p-4 border border-gray-300 rounded-lg outline-none resize-none"
        />
      </div>
    </div>
  );
}

export default Information;
