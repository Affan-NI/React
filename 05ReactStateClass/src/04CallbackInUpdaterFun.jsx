import { useState } from "react";
export default function Counter2(){
    
    let[count, setCount]=useState(0); // initialization hota hai only shuru me
   
    let incCount =()=>{
    // jab count ki value poorani val per depend kare tab is tarha karo

    // setCount(count+2);
    // or--yhe work nhi karega 1 ka hi increment hoga 2 ka nhi
    // setCount(count+1);
    // setCount(count+1);
    // OR-- isliye ese karo
       setCount((Count)=>{
         return Count+1;
       });
       setCount((Count)=>{
        return Count+1;
       });


    // jab count ki value poorani per depend na kare
    // setCount(25);

    };
    
    return (
        <div>
            <hr />
            <h3>Count={count}</h3>
            <button onClick={incCount} >Increasr Count</button>
        </div>
    );
}