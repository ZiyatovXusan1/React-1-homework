import React from "react";
 import logo from "../images/company.png"

function AboutCompony() {
  return (
    <div className="max-w-[1134px] m-auto py-[20px]">
      <h1 className="text-center font-semibold text-[32px] pb-[16px]">
        О компании <span className="text-amber-500">LEANGROUP</span>
      </h1>
      <div className="flex justify-between items-center gap-[10px]">
        <img src={logo} alt="" className="h-[300px] w-[552px]  "/>
        <p className="text-[15px]  text-gray-400 ">
          Компания ООО «ЛеанГрупп» начала свою деятельность в 1999 году и на
          сегодняшний день является ведущей компанией по производству ламинатных
          и экструзионных туб.<br /><br />
          Имея две технологии – для производства ламинатных 
          и экструзионных туб, мы предлагаем вам широкий спектр возможностей.
          Большим преимуществом является собственный печатный цех в ламинате и
          in-line печать в экструзии с возможностью различных дополнительных
          опций декора. Особое внимание уделяется работе с поставщиками для
          контроля и поддержания качества производимой нами продукции.
          <br /><br />
           С января
          2018 года компания стала членом Европейской Ассоциации производителей
          туб (ETMA), что подтверждает сильную позицию бренда и на рынке Европы.
        </p>
      </div>
    </div>
  );
}

export default AboutCompony;
