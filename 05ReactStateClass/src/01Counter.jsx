// 1
// export default function Counter(){
//     let count = 0;
//     function incCount(){
//         count +=1;
//         console.log(count);
//     }

//     return (
//         <div>
//             <h3>Count={count}</h3>
//             <button onClick={incCount}>Increasr Count</button>
//         </div>
//     );
// }


// 2
import { useState } from "react";
export default function Counter(){
    // let arr=useState(0);
    // console.log(arr);
    // or--ya destructure karo
    // let [stateVariable, setStateVariable]=useState(0);
    // or
    let[count, setCount]=useState(0); // initialization hota hai only shuru me
    console.log("component is rendered");
    console.log(`count : ${count}`);

    let incCount =()=>{
        setCount(count+1);  //statevariable ki vale fun call pe nhi balki render stage per update hoti hai.
        console.log(`inside incCount, count=${count}`);
    };

    return (
        <div>
            <h3>Count={count}</h3>
            <button onClick={incCount} >Increasr Count</button>
        </div>
    );
}