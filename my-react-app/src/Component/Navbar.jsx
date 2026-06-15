function Navbar(pros){

    return (
       <div>
            <h2>This is {pros.user} and age {pros.age}</h2>

            <img src={pros.imag} alt="profile" width="100" />
          </div>
)
    }
export default Navbar;