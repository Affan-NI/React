// function handleClick(event){
//     console.log("Hellow");
//     console.log(event);
// }
// export default function Form (){
//     return(
//         <div>
//             <button onClick={handleClick} >Click me!</button>
//         </div>
//     );
// }

function handleformSubmit(event){
    event.preventDefault();
    console.log("form was submitted");
    
}
export default function Form (){
    return(
        <form onSubmit={handleformSubmit}>
            <input placeholder="write something"/>
            <button>Submit</button>
        </form>
    );
}