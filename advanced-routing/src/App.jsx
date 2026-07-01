import Navbar from './Component/Navbar.jsx'
import Footer from './Component/Footer.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';
import NotFound from './pages/NotFound.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Kid from './pages/Kids.jsx';
import Courses from './pages/Courses.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import Navbar2 from './Component/Navbar2.jsx';

import {Route,Routes} from 'react-router-dom';
const App = () =>{
    return <div className='h-screen bg-black text-white'>
        <Navbar />
        <Navbar2 />
           <Routes>
               <Route path='/' element={<Home />} />
               <Route path='/about' element={<About />} />
               <Route path='/courses' element={<Courses />} />
              <Route path='/courses/:id' element={<CourseDetail />} />

{/*                <Route path='/contact' element={<Contact />} /> */}
               <Route path='/product' element={<Product />} />
             <Route path='/product/men' element={<Men />} />
           <Route path='/product/women' element={<Women />} />
               <Route path='/product/kids' element={<Kid />} />


               <Route path='*' element={<NotFound />} />
               </Routes>

        <Footer />
        </div>
    }
export default App