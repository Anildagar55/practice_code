const Navbar=(props)=>{
    function changeTheme(){
        props.setTheme('dark')
//         console.log('time change')
        }

    return (
        <div>
            {props.theme}
          <button onClick={changeTheme}>
              Change Theme
              </button>
            </div>
        )
    }
export default Navbar