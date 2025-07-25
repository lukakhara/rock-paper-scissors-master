import React from "react";

const Shape = ({ src, classes, onClick }) => {
  return (
    <button
      className={`relative rounded-full size-[100px] md:size-[120px]  shadow-[inset_0_5px_0_rgba(0,0,0,0.2)]  grid place-items-center 
        z-10  cursor-pointer overflow-visible choice-btn
        before:absolute before:-inset-[15%] ${classes} before:rounded-full before:z-[-1]  
        after:absolute after:inset-0 after:bg-white after:rounded-full after:z-[5] choise`}
      onClick={onClick}
    >
      <img src={src} alt="shape" className="relative z-20  " />
    </button>
  );
};
//  before:[background:var(--Paper-Gradient)]

export default Shape;
