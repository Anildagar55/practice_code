import About from '../pages/About.jsx'
import Contact from '../pages/Contact.jsx'
import Home from '../pages/Home.jsx';
import Product from '../pages/Product.jsx';
import {Link} from 'react-router-dom';
import Courses from '../pages/Courses.jsx'
const Navbar =()=>{
return (
    <div className='px-8 py-4 flex justify-between bg-cyan-900'>
        <h2>Anil</h2>
        <div className='flex text-l font-bold gap-10'>

            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/courses'>Courses</Link>
{/*             <Link to='/contact'>Contact</Link> */}
            <Link to='/product'>Product</Link>

        </div>
        </div>
    )
    }
export default Navbar