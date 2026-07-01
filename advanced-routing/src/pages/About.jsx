import Home from './Home.jsx'
import {useNavigate} from 'react-router-dom'
const About=()=>{
    let navigate=useNavigate()
    const handClick=()=>{
        navigate('/')
        }

    return (
        <div>
{/*             <button onClick={handClick} className ='bg-emerald-800 m-2 px-5 py-2 rounded active:scale-95'>Return to Home page</button> */}
{/*             <button onClick={()=>{ */}
{/*                 navigate(-1) */}
{/*                 } */}
{/*             } className='bg-pink-800 px-4 py-2 rounded active:scale-90' */}
{/*             >Back Page</button> */}
            <h1>About Page</h1>
            </div>
            )
    }
export default About