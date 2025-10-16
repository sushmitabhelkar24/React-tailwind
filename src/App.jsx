import React from 'react';
import Residence from './components/Residence';
import Cards from './components/Cards';
import Futala from './images/futala.jpg';
import Deekshabhomi from './images/dekshabhomi.jpg';
import Ramanscience from './images/ramanscience.jpg';
import Mandir from './images/swaminarayan.jpg';
import Tiger from './images/tiger.jpg';
import Metro from './images/metro.jpg';
import Marbat from './images/marbhat.jpg';
import Oranges from './images/oranges.jpg';

function App() {
  return (
    <>
    <div>
      <h1 className='text-center p-2 bg-gray-600 text-white text-2xl h-[60px]'>The Orange City Nagpur🍊🍊</h1>
    </div>
    <div className='flex flex-row'>
      <div className='h-lvh bg-amber-600 w-[1300px] flex flex-row flex-wrap justify-between py-4'>
        <Cards img={Deekshabhomi} title="Deekshabhomi" description='Forging a New Path to Justice' buttonText="tourist" buttonVariant="primary" />

        <Cards img={Tiger} title="Tiger capital of Indian" description="Surrounded by many Tiger Reserves " buttonText="Infrastruture" buttonVariant="secondary"/>

        <Cards img={Mandir} title="Swami Narayan" description="One God ,One Nation ,One Vision" buttonText="tourist" buttonVariant="primary"/>

        <Cards img={Marbat} title="Marbat Festival" description="Uniqueness Of Nagpur Since Century" buttonText="uniqueness" buttonVariant="tertiary"/>

        <Cards img={Metro} title="Maha Metro" description="Smartness to Minimize Distance time" buttonText="Infrastruture" buttonVariant="secondary"/>

        <Cards img={Futala} title="Futala" description="Where Nagpur's Heartbeat Meets the Water" buttonText="tourist" buttonVariant="primary"/>
         
        <Cards img={Oranges} title="Oranges" description="A Citrus Delight Like No Other" buttonText="uniqueness" buttonVariant="tertiary"/>

        <Cards img={Ramanscience} title="Raman Science" description="Lighting up the world with knowledge and wonder" buttonText="tourist" buttonVariant="primary"/>

       </div>
      <div className=' bg-green-800 w-[300px] flex flex-col justify-between '>
         <Residence letter="N"/>
         <Residence letter="A"/>
         <Residence letter="G"/>
         <Residence letter="P"/>
         <Residence letter="U"/>
         <Residence letter="R"/>
       </div>
    </div>
    </>
  )
}

export default App
