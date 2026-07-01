const ThemeContext =(props)=>{
    return (
        <div className='h-screen bg-black text-white'>
        {props.children}
        </div>
        )
    }
export default ThemeContext