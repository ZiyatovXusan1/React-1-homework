import React from "react";
import Logo from "../images/Logo (3).png";
import Social from "../images/Social.png";
import FooterImg from "../images/Footer.png";

function Footer() {
  return (
    <div className="bg-[#00103D]/5">
      <div className="max-w-[1134px] m-auto py-[30px]">
        <div className="flex items-center justify-between">
          <img src={Logo} alt="" />
          <img src={Social} alt="" />
        </div>
        <div className="w-full h-[2px] bg-gray-500 my-[10px]"></div>
        <div className="flex justify-between">

          <div className="flex flex-col gap-[12px] pt-[12px]">
            <h1 className="pb-[12px] font-semibold text-[24px]">Продукция</h1>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Ламинатные тубы
            </p>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Экструзионные тубы
            </p>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Другая упаковка
            </p>
          </div>
          
          <div className="flex flex-col gap-[12px] pt-[12px]">
            <h1 className="pb-[12px] font-semibold text-[24px]">Компания</h1>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              О нас
            </p>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Наша команда
            </p>
            <a href="" className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">Сертификаты</a>
          </div>

          <div className="flex flex-col gap-[12px] pt-[12px]">
            <h1 className="pb-[12px] font-semibold text-[24px]">Разделы</h1>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Контакты
            </p>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Новости
            </p>
            <p className="font-medium hover:cursor-pointer tex-[16px] text-gray-600">
              Вакансии
            </p>
          </div>
          <img src={FooterImg} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Footer;
