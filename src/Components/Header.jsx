import { useState } from 'react'
import logo from '/src/assets/images/logo.svg'


function Header({score}) {

  return (
    <div className='nunito-sans-normal w-full border-3 border-Header-Outline rounded-[5px] p-5 flex 
    justify-between  md:w-[70%] xl:w-1/2'>
        <img src={logo} alt="logo" />
        <div className='bg-white  px-8 rounded-[5px] flexCenter  flex-col  '>
            <p className='text-Score-Text font-[600] tracking-[3px] pt-3'>SCORE</p>
            <h1 className='text-Dark-Text font-bold text-[3rem]'>12</h1>
        </div>
    </div>
  )
}

export default Header