import React, { useState } from 'react';
import './App.css';

export default function CounterApp(){
  const [count, setCount] = useState(0);

  const increment = () =>{
    setCount(count + 1);
  }

  const decrement = () =>{
    setCount(count -1);
  }

  const reset = () =>{
    setCount(0);
  }

return(
  <div  className='w-full min-h-screen flex items-center justify-center bg-linear-to-b from-sky-950 to-indigo-900 font-sans p-4'>
     <div id="comets">
            <i></i>
            <i></i>
            <i></i>
    </div>
  {/* Card */}
  <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm absolute absolute-col items-center justify-center border-4 border-gray-300">

    <h1 className="text-2xl font-bold text-gray-700 mb-4">
          Aplikasi Clicker
        </h1>
        
        <h2 className="text-6xl font-extrabold text-blue-600 mb-8">
          {count}
        </h2>
  <div className="flex justify-center gap-3">
          <button 
            onClick={decrement} 
            className="px-4 py-2 bg-gray-200 text-ember-100 rounded hover:bg-gray-300 transition"
          >
            Kurangi (-)
          </button>
          <button 
            onClick={reset} 
            className="px-4 py-2 bg-red-500 text-ember-100 rounded hover:bg-red-600 transition"
          >
            Reset
          </button>
          <button 
            onClick={increment} 
            className="px-4 py-2 bg-teal-400 text-ember-100 rounded hover:bg-teal-500 transition"
          >
            Tambah (+)
          </button>
        </div>
      </div>
    </div>
  );
}