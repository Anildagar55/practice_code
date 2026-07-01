import {Routes} from 'react-router-dom'
import {Route} from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Product from './pages/product.jsx'
import Navbar from './Components/Navbar.jsx'
const App=()=>{

    return (
        <div className='h-screen bg-black text-white'>
           <Navbar />
            <Routes>
        <Route path='/' element={<Home />} />
     <Route path='/about' element={<About />} />
     <Route path='/contact' element={<Contact />} />
     <Route path='/product' element={<Product />} />
        </Routes>
        <h2>THis is Navbar</h2>
        </div>
        )
    }
export default App