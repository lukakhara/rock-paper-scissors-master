import { useState } from "react";
import logo from "/src/assets/images/logo.svg";

function Header({ score }) {
  return (
    <header
      className="w-full border-3 border-Header-Outline rounded-[15px] p-5 flex 
    justify-between  md:w-[70%] xl:w-1/2 gap-2 z-12 sm:max-w-[70%]"
    >
      <img src={logo} alt="logo" className="" />
      <div className="bg-white  px-4  xl:px-10 xl:py-2 rounded-[5px] flexCenter  flex-col  ">
        <p className="text-Score-Text   tracking-[3px] text-[1rem]">SCORE</p>
        <h1 className="text-custom-color barlow-bold xl:text-[4rem] text-[2.5rem]  leading-none">
          {score}
        </h1>
      </div>
    </header>
  );
}

export default Header;
