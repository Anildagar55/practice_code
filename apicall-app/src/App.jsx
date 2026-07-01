import axios from 'axios'
import {useState}from 'react'
const App=()=>{
//     const getData=async()=>{
//        const responce=await axios.get('https://jsonplaceholder.typicode.com/users')
//        console.log(responce.data)
//         }

const[data,setData]=useState([])

const getData=async ()=>{
    const responce= await axios.get('https://picsum.photos/v2/list')

    setData(responce.data)
    console.log(responce);
    }
    return <div>
        <button onClick={getData}>Get Data</button>
        <div>
            {data.map(function(elem,idx){
                return <h3>hello,{elem.author}</h3>
                })}
        </div>
        </div>
    }

export default App