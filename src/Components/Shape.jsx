import React from 'react'


const Shape = ({src,classes,onClick}) => {
  return (
    <div className={`border-14   rounded-full size-[120px] 
     bg-white flexCenter ${classes} absolute cursor-pointer hover:opacity-70 `}
            onClick={onClick}>
        <img src={src} alt="paper" className='m-6'/>
    </div>
  )
}

export default Shape