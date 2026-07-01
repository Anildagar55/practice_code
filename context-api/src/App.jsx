import Navbar from './Component/Navbar.jsx'
import {useState} from 'react'
const App=()=>{
    const[theme,setTheme]=useState('light')

return (
        <div className='h-screen bg-black text-white flex justify-between'>App
        <Navbar theme={theme}>
            <h2 className='text-white'>This is Navbar</h2>
            <h3>Bohot achha navbar</h3>
            </Navbar>
        </div>
        )
    }
    export default App