import {useNavigate} from 'react-router-dom'

const Navbar2 =()=>{
        let navigate=useNavigate()


    return <div className='bg-cyan-700 flex p-4 gap-7'>
        <button onClick={()=>{
            navigate('/')
            }}
          className ='bg-amber-600 px-3 py-2 rounded active:scale-95'>
            Return to Home Page
            </button >
            <button onClick={()=>{
                navigate(-1)
                }}
             className='bg-amber-600 px-4 py-2 rounded active:scale-90'>
             Back
             </button>
           <button onClick={()=>{
               navigate(+1)
               }}
            className="bg-amber-600 px-4 py-2 rounded active:scale-90">
            Next
            </button>
        </div>

    }
export default Navbar2