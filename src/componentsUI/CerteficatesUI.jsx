import React from 'react'
import certeficateImg from '../images/certeficate.png'
function CerteficatesUI() {
  return (
    <div className="max-w-[1134px] m-auto py-[20px]">
      <h1 className="text-center font-semibold text-[32px] pb-[16px]">
        Качество продукции подтверждают  <span className="text-amber-500">сертификаты</span>
      </h1>

      <div className='flex gap-[28px] justify-between'>
        <img src={certeficateImg} alt="" className='w-[204px] h-[294px]'/>
        <img src={certeficateImg} alt="" className='w-[204px] h-[294px]'/>
        <img src={certeficateImg} alt="" className='w-[204px] h-[294px]'/>
        <img src={certeficateImg} alt="" className='w-[204px] h-[294px]'/>
        <img src={certeficateImg} alt="" className='w-[204px] h-[294px]'/> 
      </div>
    </div>
  )
}

export default CerteficatesUI