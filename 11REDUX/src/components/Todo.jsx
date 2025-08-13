import { useSelector } from "react-redux";
import AddForm from "./AppForm";
import { useDispatch } from "react-redux";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";

export default function Todo(){
    const todos=useSelector((state)=>state.todos);
    console.log(todos);

    const dispatch=useDispatch();

    const clickHandler=(id)=>{
        console.log("delete",id);
        dispatch(deleteTodo(id));
    }

    // const taskDone=(id)=>{
    //     console.log("done task");
    //     dispatch(markAsDone(id));
    // }

    return(
        <>
        <AddForm/>
        <h2>Todo List App</h2>
        <ul>
            {todos.map((todo)=>(
                <li key={todo.id}>
                    {todo.task} 
                    <button onClick={()=>clickHandler(todo.id)}>Delete</button>
                    {/* <button onClick={()=>taskDone(todo.id)} >Mark as Done</button> */}
                 </li>
            ))}
        </ul>
        </>
    )
}