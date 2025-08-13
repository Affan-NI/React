import { useState } from "react";
export default function Counter3(){
    function init(){
        console.log("init was execute");
        return Math.random();
    }
    let[count, setCount]=useState(init); // initialization hota hai only shuru me
    console.log("component was render");
   
    let incCount =()=>{
       setCount((Count)=>{
         return Count+1;
       });
       setCount((Count)=>{
        return Count+1;
       });

    };
    
    return (
        <div>
            <hr />
            <h3>Count={count}</h3>
            <button onClick={incCount} >Increase Count</button>
        </div>
    );
}