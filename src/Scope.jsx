import React, { useState } from 'react'

function Scope() {
    const[score, setScore] = useState(0);
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-r from-green-600 via-orange-400 to-red-500'>
        <div className='bg-white p-10 rounded-2xl shadow-green-500 text-center w-[350px] shadow-violet-800 shadow-2xl'>

        <h2 className='text-2xl font-bold text-violet-700  mb-2'>Cricket Score</h2>
        <p className='text-blue-500 mb-6'>State Example Using <span className='font-bold'>useState()</span></p>
      <h1 className='text-7xl font-extrabold text-blue-600 mb-8'>{score}</h1>
      <button className='bg-blue-600 px-8 py-3 text-white text-lg font-semibold rounded-xl hover:bg-blue-700
      active:scale-95 transition-all duration-200 shadow-[2px_5px_10px_rgba(0,200,350,1)]'
      onClick={() => {
        setScore (score + 1);
      }}>Increment</button>
      <button className='bg-blue-600 px-8 py-3 text-white text-lg font-semibold rounded-xl hover:bg-blue-700
      active:scale-95 transition-all duration-200 shadow-[2px_5px_10px_rgba(0,200,350,1)]'
      onClick={() => {
        setScore ( score>0 ? score-1 : 0);
        }}>Decrement</button>


      </div>
    </div>
  )
}

export default Scope
