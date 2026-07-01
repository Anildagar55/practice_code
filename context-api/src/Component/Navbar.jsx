const Navbar=(props)=>{
    console.log(props.children[0])
    return (
        <div className='flex gap-10 h-10 rounded px-3 py-2 bg-blue-500'>
                    {props.children[0]}

        <h4>Home</h4>
        <h4>About</h4>
        <h4>Contact</h4>
        <h4>{props.theme}</h4>
        </div>
        )
    }
export default Navbar