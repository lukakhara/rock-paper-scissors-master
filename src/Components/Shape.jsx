import React from 'react'


const Shape = ({src,classes,onClick}) => {
  return (
    <div className={`border-14   rounded-full size-[120px]  shadow-[inset_0_5px_0_rgba(0,0,0,0.2)] "
     bg-white flexCenter ${classes} absolute cursor-pointer hover:opacity-70 `}
            onClick={onClick}>
        <img src={src} alt="shape" className='m-6'/>
    </div>
  )
}

export default Shape