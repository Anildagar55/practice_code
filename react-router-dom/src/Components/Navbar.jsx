import {Link} from 'react-router-dom'
const Navbar=()=>{
    return  (
    <div className='bg-blue-300 flex justify-between items-center px-2 py-2 ' >
                           <h3 >Anil</h3>
                           <div className='flex justify-center items-center text-xl font-bold gap-10 '>
                               <Link to="/">Home</Link>
                               <Link to='/about'>About</Link>
                               <Link to='/contact'>Contact</Link>
                               <Link to='/product'>Product</Link>
                               </div>
                               </div>
                               )
    }
export default Navbar