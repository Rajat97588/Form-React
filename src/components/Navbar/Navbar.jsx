import React from 'react'
import { Ri24HoursLine } from "react-icons/ri";



const Navbar = () => {
  return (
    <nav className=' flex  justify-between p-4'>
        <div className=' animate-spin'>
<Ri24HoursLine size={130} />

        </div>
      

<div >
<ul className='flex gap-20 text-lg font-bold '>
    <li   className=" cursor-pointer text-red-500 font-serif drop-shadow-lg hover:scale-110 transition">Home</li>
    <li  className=" cursor-pointer text-red-500 font-serif drop-shadow-lg hover:scale-110 transition">About</li>
    <li  className="cursor-pointer text-red-500 font-serif drop-shadow-lg hover:scale-110 transition">Contact</li>
</ul>
</div>

    </nav>
  )
}

export default Navbar
