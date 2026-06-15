import {Bookmark} from 'lucide-react';
import React from 'react'

function Card(props){
     return(
              <div className='parent'>
                  <div className='card'>
                      <div className='top'>
                          <img src={props.brandLogo} alt="top" />
                       <button>Save <Bookmark /></button>
                          </div>
                      <div className = 'center'>
                          <div>
                          <h3>{props.companyName} <span>{props.datePosted}</span></h3>
                          <h2>{props.post}</h2>
                          <div className='tag' >
                          <h4>{props.tag1}</h4>
                          <h4>{props.tag2}</h4>
                          </div>
                          </div>
    </div>
                          <div className='bottom'>
                              <div>
                              <h3>{props.pay}</h3>
                              <p>{props.location}</p>
                              </div>
                              <div>
                              <button>Apply now</button>
                              </div>
                               </div>
                              </div>
                              </div>
              )
  }
    export default Card;



{/* //     return ( */}
{/* //         <div className='parent'> */}
{/* //             <div className="card"> */}
{/* //                 <img src={pros.img} alt="bird" /> */}
{/* //             <h1>{pros.userName}</h1> */}
{/* //             <p>{pros.position}</p> */}
{/* //             <button>View Profile</button> */}
{/* //             </div> */}
{/* //  */}
{/* //             </div> */}
{/* //  */}
{/* //         ); */}
{/* //     } */}
{/* // export default Card */}