import React from 'react';
import Button from './Button'


function Cards({img,title,description,buttonText,buttonVariant}) {
  return (
    <>
    <div className='border-2 border-solid border-red-500 w-[300px] h-[300px] rounded-2xl bg-amber-200 relative'>
      <img src={img} alt="deeshabhomi" className="h-[180px] w-[280px] block mx-auto my-2 pt-6" />  
      <div className='flex flex-col'>
      <span className='text-center m-2 text-2xl '>{title}</span>
      <span className='text-center  text-[12px]'>{description}</span>
      <Button text={buttonText} variant={buttonVariant}/>
      </div>
    </div>  
    </>
  )
}

export default Cards
