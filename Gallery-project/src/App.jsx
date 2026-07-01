import axios from 'axios'
import {useState,useEffect} from 'react'
import { ExternalLink } from 'lucide-react';

const App=()=>{
    const[userData,setUserData]=useState([]);
    const[index,setIndex]=useState(1);
    const getData=async ()=>{
       const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
       setUserData(response.data)
        }

    useEffect (function(){
        getData(),[index]
        })

    let printUserData=<h3 className='text-gray-400  text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading.....</h3>
    if(userData.length >0){
        printUserData=userData.map(function(elem,idx){
            return <div key={elem.idx} >
                <a href={elem.url} target='_black' >
                   <div className='relative overflow-hidden w-50 h-44 text-white '>
                       <img src={elem.download_url} alt="photos" className=' w-full h-full px-3 py-3 rounded-2xl object-cover' />
                         <ExternalLink className='absolute bottom-3 left-3' />
                  </div>          </a>
                         <h1 className=' px-4 py-2 font-bold '>{elem.author} </h1>

                    </div>
            })
        }
    return <div className='min-h-screen p-5  bg-black text-white'>
{/*         <button onClick={getData} className='bg-gray-500 active:bg-gray-100  mb-3 px-5 py-2 rounded'>Get Data</button> */}
     <div className="flex flex-wrap gap-4 p-2 ">{printUserData}</div>

     <div className='flex justify-center h-[80%] gap-6 items-center p-4'>
         <button onClick={()=>{
             if(index>0)
             setIndex(index-1)
           setUserData([])
             }}className='bg-amber-400 text-black rounded px-3 py-2 cursor-pointer active:scale-90 '>
         previous</button>
         <h4>Page{index}</h4>
         <button onClick={()=>{
             setIndex(index+1)
             setUserData([])
             }}
         className='bg-amber-400 text-black rounded px-3 py-2 cursor-pointer active:scale-95 '>Next</button>
         </div>
        </div>
    }
export default App