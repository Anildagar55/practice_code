import Home from '../pages/Home.jsx'
import Contact from '../pages/Contact.jsx';
import About from '../pages/About.jsx';
import {Link} from 'react-router-dom';
const Navbar = () =>{
    return (
        <div className="flex justify-between bg-blue-500 px-4 py-3">
        <h3>Hello</h3>
        <div className="flex justify-center items-center text-xl font-bold gap-15 ">
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Contact</Link>
          </div>
        </div>
        )
    }
export default Navbar
