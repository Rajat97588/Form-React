import React from 'react'

const Button = () => {
  return (
   <button className="
relative px-10 py-3 font-bold text-white rounded-xl
bg-black
before:absolute before:inset-0 before:rounded-xl
before:bg-gradient-to-r before:from-cyan-400 before:via-pink-500 before:to-purple-600
before:blur before:opacity-70 before:animate-pulse
after:absolute after:inset-0 after:rounded-xl
after:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.6),transparent)]
after:translate-x-[-100%] hover:after:translate-x-[100%]
after:transition after:duration-1000
hover:scale-110 active:scale-95
transition-all duration-300
shadow-[0_0_25px_rgba(168,85,247,0.8)]
">
  Submit
</button>

  )
}

export default Button
