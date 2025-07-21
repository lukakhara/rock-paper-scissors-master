import { useState } from 'react'
import logo from '/src/assets/images/logo.svg'


function Header() {
  const [score,setScore] = useState(0)

  return (
    <div className='w-full border-2 border-Header-Outline rounded-[5px] p-3 flex 
    justify-between  md:w-[70%] xl:w-1/2'>
        <img src={logo} alt="logo" />
        <div className='bg-white p-4 rounded-[5px] flexCenter  flex-col '>
            <p className='text-Score-Text'>SCORE</p>
            <h1 className='text-Dark-Text text-[2rem]'>{score}</h1>
        </div>
    </div>
  )
}

export default Header