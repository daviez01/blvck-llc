import React from 'react'

const Title = ({ title, subTitle, align}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${align === "left" && " md:items-start md:text-left"}`}>
      <h1 className='text-4xl md:text-[40px] font-semibold'>{title}</h1>
      <p className='text-sm md:text-base text-gray-500/90 max-w-156 mt-2'>{subTitle}</p>
    </div>
  )
}

export default Title