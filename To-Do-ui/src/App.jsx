import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import {Routes,Route} from 'react-router-dom';
import Navbar from './Components/Navbar.jsx'
import Dashboard from './pages/DashBoard.jsx'
import Navbar2 from './Components/Navbar2.jsx';
const App = () =>{
    return (
        <div className='bg-black h-screen text-white '>


{/*                 <div class="text-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"> */}
                <Routes>
                      <Route path="/" element={<> <Navbar /><Navbar2 /> <Home /> </>} />
                      <Route path="/about" element={<><About /></>} />
                      <Route path="/contact" element={<><Contact /></>} />
                  <Route path="/dashboard" element={<><Dashboard /></>} />

                    </Routes>


{/*                     </div> */}
            </div>
        )
    }
export default App