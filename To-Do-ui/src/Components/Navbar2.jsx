import {Link} from 'react-router-dom';
import Dashboard from '../pages/DashBoard.jsx'
const Navbar2=()=>{
    return (
        <div className="flex justify-between bg-amber-500 px-10 py-23 text-white">
<nav><Link to="/dashboard">Dashboard</Link>
     </nav>    </div>
     )
    }
export default Navbar2