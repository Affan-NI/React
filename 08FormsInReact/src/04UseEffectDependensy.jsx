import { useState, useEffect } from "react";

export default function Counter2(){
    let [countx, setCountx]=useState(0);
    let [county, setCounty]=useState(0);

    let incCountx=()=>{
        setCountx((currCount)=>currCount+1);
    }
    let incCounty=()=>{
        setCounty((currCount)=>currCount+1);
    }


    useEffect(
        function printSomthing(){
        console.log("this is a side-effect");
        },
        // [countx] //jab countx update hoga tab useeffect fun exicute haga.
        // [county]
        // [countx,county]
        [] //only 1st render per exicute hoga rerender per nhi.
    )

    return(
        <div>
            <h3>Countx = {countx}</h3>
            <button onClick={incCountx} >+1</button>
            <h3>Count = {county}</h3>
            <button onClick={incCounty} >+1</button>
        </div>
    )
}