function printHellow(){
    console.log("Hellow");
}

function printBye(){
    console.log("bye");
}

function DbClick(){
    console.log("you double clicked");
}

export default function Button (){
    return(
        <div>
            <button onClick={printHellow} >Click me!</button>
            <p onClick={printBye}>This parah is for event demo</p>
            <button onDoubleClick={DbClick} >Double click me!</button>
        </div>
    );
}