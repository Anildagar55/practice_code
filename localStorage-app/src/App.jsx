 const App =()=>{
//      localStorage.setItem("anil","ada")]
// const name=localStorage.getItem('anil')
// console.log(name)

const user={
    username:'anil',
    age:18,
    city:'jaipur'
    }
// localStorage.setItem('user',user);
localStorage.setItem('user',JSON.stringify(user))
const user1=JSON.parse(localStorage.getItem('user'))
console.log(user)
console.log(user1)
// localStorage.clear()
     return <div>hello</div>

     }
 export default App