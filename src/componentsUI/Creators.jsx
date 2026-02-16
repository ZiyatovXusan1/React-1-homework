import React from "react";
import Darya from "../images/Darya.png";
import Ekaterina from "../images/Ekaterina.png";
import Dmitriy from "../images/Dmitriy.png";
import Elena from "../images/Elena.png";
import Evganiy from "../images/Evganiy.png";

function Creators() {
  return (
    <div className="max-w-[1134px] m-auto py-[20px]">
      <h1 className="text-center font-semibold text-[32px] pb-[16px]">
        Наша <span className="text-amber-500">команда</span>
      </h1>
      <div className="flex justify-between items-center gap-[10px]">
        <div className="flex flex-col w-[203px] items-center justify-center">
          <img src={Darya} alt="" />
          <h1 className="text-[15px] font-medium">Войнич Дарья</h1>
          <p className="text-[13px] text-gray-500 text-center">
            Заместитель директора по продажам
          </p>
          <h1 className="text-[15px] font-medium">+375 (17) 270-53-77 (317)</h1>
          <h1 className="text-white">ec</h1>
        </div>
        <div className="flex flex-col w-[203px] items-center justify-center">
          <img src={Ekaterina} alt="" />
          <h1 className="text-[15px] font-medium">Мисько Екатерина</h1>
          <p className="text-[13px] text-gray-500 text-center">
            Начальник отдела сопровождения
          </p>
          <h1 className="text-[15px] font-medium">+375 (17) 270-53-77 (115)</h1>
          <h1 className="text-[15px] font-medium"> +375 29 112-73-48</h1>
        </div>
        <div className="flex flex-col w-[203px] items-center justify-center">
          <img src={Dmitriy} alt="" />
          <h1 className="text-[15px] font-medium">Дмитроченко Дмитрий</h1>
          <p className="text-[13px] text-gray-500 text-center">
            Начальник отдела допечатной подготовки
          </p>
          <h1 className="text-[15px] font-medium">+375 (17) 270-53-77 (115)</h1>
          <h1 className="text-[15px] font-medium"> +375 29 112-73-48</h1>
        </div>
        <div className="flex flex-col w-[203px] items-center justify-center">
          <img src={Evganiy} alt="" />
          <h1 className="text-[15px] font-medium">Антух Евгений</h1>
          <p className="text-[13px] text-gray-500 text-center">
            Начальник отдела снабжения
          </p>
          <h1 className="text-[15px] font-medium">+375 (17) 270-53-77 (115)</h1>
          <h1 className="text-[15px] font-medium"> +375 29 112-73-48</h1>
        </div>
        <div className="flex flex-col w-[203px] items-center justify-center">
          <img src={Elena} alt="" />
          <h1 className="text-[15px] font-medium">Мисник Елена</h1>
          <p className="text-[13px] text-gray-500 text-center">
            Специалист по работе с клиентами
          </p>
          <h1 className="text-[15px] font-medium">+375 (17) 270-53-77 (115)</h1>
          <h1 className="text-[15px] font-medium"> +375 29 112-73-48</h1>
        </div>
      </div>
      <div className="m-auto flex items-center justify-center">
        <button className="text-amber-400 border rounded border-amber-400 py-1.5 px-8  mt-[40px]">
          Наша команда
        </button>
      </div>
    </div>
  );
}

export default Creators;
