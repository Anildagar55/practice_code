import Appform2 from './Component/Appform2.jsx';
function App(){
    return <Appform2 />

    }
export default App
// import React,{useState} from 'react'
// const App= () =>{
//     const[num,setNum]=useState({user:'anil',age:20})
//     const btnClicked=()=>{
//         const newNum={...num}
//         newNum.user='dagar'
//         newNum.age=26
//         setNum(newNum);
//         }
//     const specificChange = () => {
//         setNum(prev=>({...prev,age:50}))
//         }
//     const [number,setNumber]=useState(10)
//   function batchupdated(){
//       setNum(prev=>(prev+1))
//       setNum(prev=>(prev+1))
//       setNum(prev=>(prev+1))
//       }
//     return (
//         <div>
//             <h1> Name : {num.user} <br />age : {num.age}</h1>
//             <button onClick={btnClicked}>click</button>
//             <button onClick={batchupdated}> batchupdate button</button>
//             </div>
//         )
//     }
// export default App

// function App(){
//     const[num,setNum]=useState(0)
//     function increaseNum(){
//         setNum(num+1)
//         }
//     function decreseNum(){
//         setNum(num-1)
//         }
//     function jumpNum(){
//         setNum(num+5);
//         }
//     return (
//         <div>
//             <h1 className=' mt-10 ml-10 flex justify-center items-center w-100 h-50 p-10 bg-pink-100'>{num}</h1>
//             <button onClick={increaseNum} className='ml-10 mt-20 w-50 h-20 px-10  bg-pink-500'>increase</button>
//             <button onClick={decreseNum} className='ml-5 w-50 h-20 px-5 bg-red-500'>decrese</button>
//            <button onClick={jumpNum} className='ml-30 flex mt-10 w-50 h-20 p-10 items-center bg-yellow-500'>Increase by 5</button>
//             </div>
//         )
//
//     }
// export default App
//

// function App(){
//     const[num,setNum]=useState(10)
//     const[userName,setuserName]=useState('anil')
//     function changeNum(){
//         setNum(20)
//         setuserName('jatt')
//         }
// return (
//     <div>
//         <h1 className='bg-red-500'>value of num is {num} <br /> value of user is {userName} </h1>
//         <button onClick={changeNum}>Click</button>
//         </div>
//     )
// }
// export default App


// function App(){
//     let a=10;
//     function changeA(){
//         console.log(a);
//                 a=30;
//                 console.log(a);
//                 }
//     return (
//         <div>
//     <h1>a value is {a}</h1>
//     <button onClick={changeA}>Click</button>
//
//     </div>
//     )
//     }
// export default App
//




// function App(){
//     function anil(){
//        console.log("button is check");
//         }
//     function inputChanging(val){
//         console.log(val);
//         }
//     function pageScrolling(deltay){
//         if(deltay>0){
//             console.log('seeda scrolling');
//             }else{
//                 console.log("ulta scrolling");
//                 }
//         }
//     return(
//         <div onWheel={(elem)=>{
//             pageScrolling(elem.deltay)
//             }}>
//         <div className="page1">eff</div>
//         <div className ='page2'></div>
//         <div className="page3"></div>
//         </div>
//         )

//     return (
//         <div>
//             <input onChange={ function(elem){
//                 inputChanging(elem.target.value)
//                 }}
//             type="text"
//             placeholder='Enter Name'
//             />
//             </div>
//         )

//     return (
//         <div>
//             <input onChange ={inputChanging} type="text" placeholder="Enter Name" />
//             </div>
//         )

//     return (
//         <div>
//             <input onClick={
//                 ()=>{
//                     console.log('input per click hua hai.')
//                     }
//                 }
//             type="text" placeholder='Enter Name' />
//             </div>
//         )
//     return (
//         <>
//         <div>hello world</div>
// <button onMouseEnter={anil} >Click here</button>
//         </>
//         )
//     }
// export default App