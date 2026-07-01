import React from 'react'
import { useState } from 'react'
const Appform =()=>{

//     const submitHandler = (e) => {
//         e.preventDefault();
//         console.log('Form Submitted');
//     }

const[title,setTitle]=useState('')
     const submitHandler = (a) =>{
         a.preventDefault()
         console.log('form submitted by ',title);
         setTitle('')
         }
    return (
        <div className="h-screen bg-black">
            <form className="w-20 h-20 flex justify-center items-center gap-5 px-50  "
            onSubmit={(e) =>{
                submitHandler(e)
                }
            }>
        <input className=' bg-pink-500 p-2' type="text" placeholder='Enter your name'
         value={title} onChange= {(e)=>{
             setTitle(e.target.value);
//             console.log(e.target.value);
            }} />
        <button className='bg-red-200' >Submit</button>
        </form>
        </div>
        )}
    export default Appform