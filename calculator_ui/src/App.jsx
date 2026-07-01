import { Divide } from 'lucide-react';
import { Delete } from 'lucide-react';
import {useState} from 'react';
const App=()=>{
    const[num,setNum]=useState("")
    const[history,setHistory]=useState([])
    const[showHistory,setShowHistory]=useState(false)

 function handleClick(value) {
     setNum((prev) => prev + value);
   }

function calculate() {
  try {
      const answer=eval(num);
      setHistory((prev)=>[...prev,`${num}=${answer}`]);
    setNum(answer.toString());
    console.log(history)
  } catch {
    setNum("Error");
  }
}

function clearAll() {
  setNum("");
}

function deleteOne() {
  setNum((prev) => prev.slice(0, -1));
}
function historyName(){
    {history.map((item, index) => (
                           <p key={index}>{item}</p>
                         ))}
    }
    return (
        <div className = 'flex justify-center min-h-screen  bg-black text-white' >app
            <div className='bg-cyan-500 flex flex-col gap-5 '>
                <div>
<button onClick={() => setShowHistory(!showHistory)}className='bg-red-500 active:scale-95 p-3'>
        History
      </button>
 {showHistory && (
        <div className='bg-amber-500'>
          {history.length > 0 ? (
            history.map((item, index) => (
              <p key={index}>{item}</p>
            ))
          ) : (
            <p>No History</p>
          )}
        </div>
      )}
  </div>
  <div className="bg-white h-20 mx-6 mt-50 rounded-lg flex items-center justify-end px-4 text-3xl text-black">
    {num || "0"}
  </div>                <div className='flex justify-center items-center text-4xl gap-10 px-10'>
                <button  onClick={clearAll} className="mt-20 w-16 h-16 rounded-full active:scale-95 bg-white text-black text-2xl ">AC</button>
                <button onClick={() => handleClick("%")} className="mt-20 w-16 h-16 rounded-full active:scale-95 bg-white font-bold text-black text-2xl">%</button>
                <button onClick={deleteOne} className="mt-20 w-16 h-16 rounded-full active:scale-95 bg-white flex justify-center items-center text-black text-2xl">    <Delete /></button>
                  <button onClick={() => handleClick("/")} className="mt-20 w-16 h-16 rounded-full active:scale-95 bg-white flex justify-center items-center text-black text-2xl"><Divide />
                </button>
                </div>
 <div className='flex text-4xl gap-10 px-10'>
                               <button onClick={() => handleClick("7")}  className="w-16 h-16  rounded-full active:scale-95 bg-gray-700 text-white text-2xl">7</button>
                               <button  onClick={() => handleClick("8")} className=" w-16 h-16 rounded-full active:scale-95 bg-gray-700 text-white text-2xl">8</button>
                               <button  onClick={() => handleClick("9")} className=" w-16 h-16 rounded-full active:scale-95 bg-gray-700 text-white text-2xl">9</button>
                               <button  onClick={() => handleClick("*")} className="w-16 h-16 rounded-full active:scale-95 bg-white font-bold text-black text-2xl">*</button>
                               </div>

               <div className='flex text-4xl gap-10 px-10'>
                               <button  onClick={() => handleClick("4")}  className="w-16 h-16 rounded-full active:scale-95 bg-gray-700 text-white text-2xl">4</button>
                               <button  onClick={() => handleClick("5")} className=" w-16 h-16 rounded-full active:scale-95 bg-gray-700 text-white text-2xl">5</button>
                               <button  onClick={() => handleClick("6")} className=" w-16 h-16 rounded-full active:scale-95 bg-gray-700 text-white text-2xl">6</button>
                               <button  onClick={() => handleClick("-")} className="w-16 h-16 rounded-full active:scale-95 bg-white font-bold text-black text-2xl">-</button>
                               </div>

                                             <div className='flex text-4xl gap-10 px-10'>
                                              <button  onClick={() => handleClick("1")} className="w-16 h-16 active:scale-95 rounded-full bg-gray-700 text-white text-2xl">1</button>
                                              <button  onClick={() => handleClick("2")} className=" w-16 h-16 active:scale-95 rounded-full bg-gray-700 text-white text-2xl">2</button>
                                              <button  onClick={() => handleClick("3")} className=" w-16 h-16 active:scale-95 rounded-full bg-gray-700 text-white text-2xl">3</button>
                                              <button  onClick={() => handleClick("+")} className="w-16 h-16 active:scale-95 rounded-full bg-white font-bold text-black text-2xl">+</button>
                                              </div>

  <div className='flex text-4xl gap-10 px-10'>
                                              <button  onClick={() => handleClick("00")} className="w-16 h-16 rounded-full bg-gray-700 text-white text-2xl">00</button>
                                              <button  onClick={() => handleClick("0")} className=" w-16 h-16 rounded-full bg-gray-700 text-white text-2xl">0</button>
                                              <button  onClick={() => handleClick(".")} className=" w-16 h-16 rounded-full bg-gray-700 text-white text-2xl">.</button>
                                              <button  onClick={calculate} className="w-16 h-16 rounded-full bg-amber-500 text-white text-2xl">=</button>
                                              </div>
                </div>
            </div>
        )
    }
export default App