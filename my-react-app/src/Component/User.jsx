import React from 'react';
function User(pros){
    console.log(pros);
    return (
        <div style={{color:'white'}}>
        Anil,{pros.name}
        </div>
        )
    }
export default User