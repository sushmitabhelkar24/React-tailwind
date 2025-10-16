import React from 'react'

function Button({text,variant}) {
    const Button_style={
        primary:"bg-blue-700",
        secondary:"bg-red-800",
        tertiary:"bg-purple-900"
    }
    const Button_text={
        tourist:"Tour",
        uniqueness:"Unique",
        Infrastruture:"Infra"
    }
  return (
    <div className='absolute top-1 right-1'>
      <button className = {`${Button_style[variant]} h-[24px] w-[50px] border-orange-950 border-2 border-solid text-center rounded-2xl text-white text-[12px]`}>{Button_text[text]}</button>
    </div>
  
  )
}

export default Button
