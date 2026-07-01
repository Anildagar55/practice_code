 import {useEffect} from 'react'
 import {useState} from 'react'

const App=()=>{
    const[a,setA]=useState(0)
    const[b,setB]=useState(0);
    function aChanging(){
        console.log('A ki value change ho gai')
        }
    function bChanging(){
        console.log('B ki value change ho gai')
        }
    useEffect(function(){
     aChanging()
        },[a])
return (
    <div className='h-screen bg-black text-white'>
<h1>A is {a}</h1>
<h1>B is {b}</h1>
<button
     onClick={()=>{
         setA(a+1)
         }} className="bg-red-500 p-5 "
     >Change A</button>
     <button onClick={()=>{
         setB(b-1)}} className='px-10 py-5 bg-pink-200'
         >Change B </button>
         </div>
    )
}
 export default App
//  const App =() =>{
//
//      const[num,setNum]=useState(0);
//      const[num2,setNum2]=useState(10);
//      useEffect(function(){
//          console.log('use effect is running...');
//          },[num])
//  const handClick=()=>{
//      console.log(num);
//
//      }
//
//      return (
//          <div className ='h-screen bg-black text-white'>
//              <h1>value of num is {num}</h1>
//              <h1>value of num2 is{num2}</h1>
//              <button onMouseEnter={()=>{
//                  setNum(num+1)
//                  }}
//              onMouseLeave={()=>{
//                  setNum2(num2+10)
//                  }}
//              className='text-white flex bg-red-500'>click</button>
//
//
//              </div>
//       )
//      }
//  export default App


//      const handClick=()=>{
//          const nextnum=num.length+1;
//      setNum([...num,nextnum]);
//          };
//      return (
//          <div className='h-screen bg-black text-white '>
//              <button onClick={handClick}>Click</button>
//              <div>{num.map((items,idx) => (
//                  <h1 key={idx}>{items}</h1>
//                  ))
//              }
// </div>
//              </div>
//          )
