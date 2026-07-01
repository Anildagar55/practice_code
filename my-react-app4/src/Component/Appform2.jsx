import {useState} from 'react'
const Appform2 = () =>{

        const[details,setDetails]=useState('');
      const[task,setTask]=useState([])
      const[title,setTitle]=useState('')

    const submitHandler=(e)=>{
        e.preventDefault()
     const newTask = [...task, { title, details }];
     setTask(newTask);
        console.log(newTask);
        console.log(title,details)
        setDetails('')
        setTitle('')
        }

    const deleteNotes=(idx)=>{
        const copyTask=[...task];
        copyTask.splice(idx,1)
        setTask(copyTask)
        }

    return (
        <div className='h-screen h-full bg-black text-white'>
            <form onSubmit={ (e) => {
                submitHandler(e)
                }} className="flex justify-between itkems-start gap-4 p-10">
                <div className='flekx gap-4  items-start flex-col'>
    <input className='px-5 w-full font-medium py-2 border-2 outline-none rounded' type='text' placeholder="Enter Notes Heading"
     value={title} onChange={(e)=>{
         setTitle(e.target.value)
         }
         }
      />
    <textarea className='px-5 w-full py-2 h-32 mt-5 border-2 rounded outline-none' type='text' placeholder='Write Details'
     value={details}
     onChange={ (e) => {
         setDetails(e.target.value)
         }}
     />
    <button className='bg-white  active:bg-gray-300 pt-2 text-black px-4 py-2 rounded outline-none'>Add Notes</button>
    </div>
    </form>

    <div className= "lg:w-1/2 lg:border-l-2 p-10">
    <h1 className=' text-4xl font-bold'>Recently Notes</h1>
    <div className="flex flex-wrap gap-5 mt-6 h-full overflow-auto" >
        {task.map(function(elem,idx){
   return <div key={idx} className="relative items-start relative h-52 w-50 bg-cover  rounded-xl bg-white text-black px-5 py-5
   bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')]">
       <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
       <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.details}</p>
       <button onClick={()=>{
           deleteNotes(idx)
           }
       }
        className='absolute active:bg-gray-300 bottom-2 left-10 rounded text-xl bg-red-400 text-white px-5 justify-center items-center'>Delete</button>
       </div>

})
}

</div>
    </div>
    </div>
    )
    }
export default Appform2