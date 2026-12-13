import { useState } from "react";
import "./Todo_Form.css"


function TodoForm(){
    const[task , setTask] = useState("")
    const [tasks, setTasks] = useState([]);
    const handleEdit = (index)=>{
        const NewTask = prompt("Enter Updated Task: ")
        if (NewTask.trim()==""){
            return
        }
        const updatedTasks = [...tasks];
        updatedTasks[index] = NewTask;

        setTasks(updatedTasks);

    }
    return(
        <div>
        <div className="todo-form">
            <input 
            className="todo-input"
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}/>
            {/* <button onClick={()=>console.log("button cliked")}>Add Task</button> */}
            <button className="add-btn" onClick={()=>{
                if (task.trim() === "") {
            return;
            }
            
            setTasks([...tasks, task])
                setTask("");
            }}>Add Task</button>
            </div>
            <ul className="todo-list">
    {tasks.map((item, index) => (
        <li className="todo-item" key={index}>
            <span>{item}</span>

            <div className="task-buttons">
                <button
                    className="edit-btn"
                    onClick={() => handleEdit(index)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => {
                        setTasks(tasks.filter((_, i) => i !== index));
                    }}
                >
                    Delete
                </button>
            </div>
        </li>
    ))}
</ul>
        </div>
    )
}
export default TodoForm;

// filter() checks every task.
// _ represents the current task (we don't need its value here).
// i represents its index.
// i !== index keeps every task except the one we want to delete.
// setTasks() updates our array.