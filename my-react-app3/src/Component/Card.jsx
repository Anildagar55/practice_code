import { MoveUpRight } from 'lucide-react';

function Card(props){
    return (
        <div className='h-screen flex justify-center items-center flex '>
          <div className="relative w-[350px] h-[500px] overflow-hidden rounded-full bg-red-100">
            <img
              className="w-full object-cover"
              src={props.images}
              alt="profile"
            />
          <button className='w-7 h-7 absolute top-2 left-2 bg-white rounded-full'>{props.number}</ button>
            <MoveUpRight
          size={50}
              className="absolute bottom-2 right-2 text-red-500 bg-white rounded-full p-1"
            />
            <p className='absolute top-20 left-2 text-pink-100 w-25'>i am develpoer and what was your thongs and it founded and sjfj and mn cmj</p>

                         <div className='absolute bottom-2 left-2  bg-black  rounded-xl text-pink-500 justify-center items-center'>{props.working}
                             </div>
                <div className='flex justify-center items-center text-res'>{props.Name}</div>
                    </div>
{/*          <div className=' w-100 h-100  rounded-full bg-red-100'> */}
{/*              <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww" alt=" " /> */}
{/*                     <div>Hello world</div> */}
{/*                 <div>Anil Jat</div> */}
{/*                     </div> */}
{/*                      <div className=' w-100 h-100 text-xl font-bold rounded-full bg-red-500'> */}
{/*                             <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww" alt=" " /> */}
{/*                                 <div>hey bro </div> */}
{/*                             <div>just crzy</div> */}
{/*                                 </div> */}

</div>
        )
    }
export default Card