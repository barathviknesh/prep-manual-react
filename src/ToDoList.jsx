import React from "react";


//input
//button - complete / remove / add
// list 

const ToDoList = () => {

    const [inputValue, setInputValue] = React.useState("");
    const [tasks, setTasks] = React.useState([]);

    return (
        <>

            <div style={{ display: "flex", flexDirection: "column", padding: "10px" }}>

                <div>
                    <h1>To Do List</h1>
                    <input type="text" placeholder="Add a new task" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                    <button onClick={() => {
                        setTasks([...tasks, { text: inputValue, completed: false }]);
                    }}>Add Task</button>
                </div>

                <div>
                    <ul>
                        {
                            tasks.map((value, i) => {

                                return (
                                    <>
                                        <li id={i} style={{ textDecoration: tasks[i]?.completed ? "line-through" : "none" }}>{value.text}</li>
                                        <button onClick={() => {
                                            tasks[i].completed = !tasks[i].completed;
                                            setTasks([...tasks]);

                                        }}>{tasks[i].completed ? "Completed" : "Not Completed"}</button>
                                        <button onClick={()=> { 
                                            const newtask = [...tasks];
                                            const t = newtask.splice(i,1)
                                            setTasks([...t])}}>Remove</button>
                                    </>
                                )

                            })
                        }
                    </ul>
                </div>

            </div>

        </>
    )

}

export default ToDoList;