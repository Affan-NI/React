import { useState } from "react";
import {v4 as uuidv4} from 'uuid';

export default function TodoList(){
    let [todos, setTodos]=useState([{task: "sample-task", id: uuidv4(), isDone:false}]);
    let [newTodo, setNewTodo]=useState("");

    let addNewTask=()=>{
        // setTodos([...todos, {task:newTodo, id:uuidv4()}]);
        // OR
        setTodos((prevTodos)=>{
            return [...prevTodos, {task:newTodo, id:uuidv4(), isDone:false}];
        });
        setNewTodo(""); // task add karne per input empty ho jae.
    };

    let updateTodoValue=(event)=>{
        // console.log(event.target);
        // console.log(event.target.value);
        setNewTodo(event.target.value);
    }

    let deleteTodo=(id)=>{
        // let copy=todos.filter((todo)=> todo.id != id);
        // console.log(copy);
        setTodos(todos.filter((todo)=> todo.id != id));
    }

    let upperCaseAll=()=>{
        // let newArr=todos.map((todo)=>{
        //     return{
        //         ...todo,
        //         task: todo.task.toUpperCase()
        //     };
        // });
        // console.log(newArr);
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
            return{
                ...todo,
                task: todo.task.toUpperCase()
            };
            })
        );
    }

    let upperCaseOne=(id)=>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
                if(todo.id == id){
                    return{
                    ...todo,
                    task: todo.task.toUpperCase()
                    };
                } else{
                    return todo;
                }
            })
        );
    }

    let allTaskDone=()=>{
        setTodos(todos.map((todo)=>{
            return{
                ...todo,
                isDone:true
            }
        }));
        
    }

    let oneTaskDone=(id)=>{
        setTodos(todos.map((todo)=>{
            if(todo.id==id){
                return{
                ...todo,
                isDone:true
                }
            } else{
                return{...todo};
            }
        }));
    }

    return (
        <div>
            <input placeholder="Add a task" value={newTodo} onChange={updateTodoValue} />
            <br /><br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br /><br /><br />
            <hr />
            <h4>Task Todo</h4>
            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>
                        <span style={todo.isDone? {textDecorationLine: "line-through"} : {}} >{todo.task}</span>
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                        <button onClick={()=>upperCaseOne(todo.id)}>UpperCase One</button>
                        <button onClick={()=>oneTaskDone(todo.id)} >Task Done</button>
                    </li>
                ))}   
            </ul>

            <br />

            <button onClick={upperCaseAll} >UpperCase All</button>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <button onClick={allTaskDone} >All Task Done</button>
        </div>
    )
}