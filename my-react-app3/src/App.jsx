import Card from "./Component/Card.jsx";
function App(){
    const arry=[
        {
            i:1,
            imag:"https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww",
            work:"developer",
            name:"anil"
 },
        {      i:2,
            imag:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww",
                     work:"excutive",
                     name:"ankush"
            },
        {       i:3,
            imag:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww",
            work:"support",
            name:'zary'
            },
        {
             i:4,
                        imag:"https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww",
                        work:"Main",
                        name:"Jat"
            }
        ]
    return (
        <>
        <div className='   mt-5 flex items-center p-10 gap-10'>
            <div className='px-20 w-100 h-60 mt-10 bg-pink-100 flex flex justify-center items-center text-xl font-bold '>
                <h1 className=' text-5xl font-bold'>Customer
                <br /> <span>preparation</span><br />
                  Presentation</ h1>
                      </div>
                      { arry.map(function(elem,idx){
                          return <div key={idx}>
                            <Card className="h-screen snap-start" images={elem.imag} working={elem.work} Name={elem.name} number={elem.i} />
                 </div>
                 })
             }
             </div>
                                          <p className='text-black-500'>dskfhdufbasdghdsajghahsdfyudnsshhsndb sjdfnjd hgddsn  js bsj cghn sbus hjjskn isn cjcnms bjsmc sjak cj jajmmcdjc jj </p>
</>
        )
    }
export default App