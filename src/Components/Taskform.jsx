// export default function Taskform() {
import { useState} from "react";

export default function Taskform({ addTask}) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('medium');
    const [category, setCategory] = useState('general');
    
    const handlesubmit = (e) => {
        e.preventDefault(); 
        addTask({text: task, priority, category, completed: false});
        // reset
        setTask("");
        setPriority('medium');
        setCategory('general');
    }
    return(
        <form onSubmit={handlesubmit} className="task-form">
            <div id="inp">
                <input type="text" placeholder="Enter the task"
                value={task} onChange={(e) => setTask(e.target.value)}/>
                <button type="submit">Add Task</button>
                {/* <h1>{task} {priority} {category}</h1> */}
            </div>

            <div id="btns">
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option value="High">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>

                <select value={category} onChange={(e) => setcategory(e.target.value)}>
                    <option value="General">General</option>
                    <option value="work">work</option>
                    <option value="Personal">Personal</option>
                </select>
            </div>
        </form>
    )
}