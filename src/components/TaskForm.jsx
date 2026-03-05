import { useState } from 'react'
import '../styles/TaskForm.css'

const TaskForm = () => {
    const [error, setError] = useState({
        titleError: "",
        categoryError: "",
        priorityError: "",
        deadlineError: "",
    })

    const [filter, setFilter] = useState("all")

    const initialState = {
        taskTitle: "",
        taskCategory: "",
        taskPriority: "",
        taskDeadline: "",
    }

    const [formData, setFormData] = useState(initialState)

    const [submitedData, setSubmitedData] = useState([])

    const [satistics, setSatistics] = useState({
        totalTasks: 0,
        completed: 0,
        pending: 0,
    })

    function formatDate(date) {
        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
        })
    }

    function handleChange(e) {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()

        if(formData.taskTitle === "") {
            setError({
                titleError: "Title is required",
            })
        } else if(formData.taskCategory === "") {
            setError({
                categoryError: "Category must be selected",
            })
        } else if(formData.taskPriority === "") {
            setError({
                priorityError: "Priority must be chosen",
            })
        } else if(formData.taskDeadline === "") {
            setError({
                deadlineError: "Deadline is required",
            })
        } else {
            setSubmitedData(prev => ([
                ...prev,
                {
                    ...formData,
                    completed: false
                }
            ]))
            setSatistics(prev => ({
                ...prev,
                totalTasks: prev.totalTasks + 1,
                pending: prev.pending + 1
            }))
            setFormData(initialState)
            setError({error})
            console.log(...submitedData,formData)
        }
    }

    function handleDelete(key) {
        const data = submitedData.filter((_, k) => k !== key)
        setSatistics(prev => ({
            ...prev,
            totalTasks: prev.totalTasks - 1,
            pending: prev.pending - 1,
        }))
        setSubmitedData(data)
    }

    function handleComplete(index) {
        setSubmitedData(prev =>
            prev.map((task, i) =>
            i === index
                ? { ...task, completed: true}
                : task
            )
        )
        setSatistics(prev => ({
            ...prev,
            completed: prev.completed + 1,
            pending: prev.pending - 1,
        }))
    }

    function handleUndo(index) {
        setSubmitedData(prev =>
            prev.map((task, i) =>
            i === index
                ? { ...task, completed: false }
                : task
            )
        )
        setSatistics(prev => ({
            ...prev,
            completed: prev.completed - 1,
            pending: prev.pending + 1,
        }))
    }

    const filteredData = submitedData.filter((task) => {
        if (filter === "completed") return task.completed === true
        if (filter === "pending") return task.completed === false
        return true
    })

    return (
        <div id='task'>
            <aside>
                <div id="task-form">
                    <p id="task-form-text">ADD NEW TASK</p>
                    <hr />
                    <form id="form-task" onSubmit={handleSubmit}>
                        <div id="form-container">
                            <div id="task-form-title">
                                <label htmlFor="taskTitle">TASK TITLE</label>
                                <input type="text" name="taskTitle" id='input' 
                                placeholder='e.g. Study React' 
                                value={formData.taskTitle} onChange={handleChange} />
                                <p className='error'>{error.titleError}</p>
                            </div>

                            <div id="task-form-category">
                                <label htmlFor="taskCategory">CATEGORY</label>
                                <select name="taskCategory" id='input' 
                                onChange={handleChange} value={formData.taskCategory}>
                                    <option value="" disabled selected>Select category...</option>
                                    <option value="STUDY">STUDY</option>
                                    <option value="WORK">WORK</option>
                                    <option value="HEALTH">HEALTH</option>
                                </select>
                                <p className='error'>{error.categoryError}</p>
                            </div>

                            <div id="task-form-priority">
                                <div>
                                    <label htmlFor="taskPriority">PRIORITY</label>

                                    <label><input type="radio" name="taskPriority" value="LOW" 
                                    onChange={handleChange} checked={formData.taskPriority === "LOW"}/> Low</label>

                                    <label><input type="radio" name="taskPriority" value="MEDIUM" 
                                    onChange={handleChange} checked={formData.taskPriority === "MEDIUM"}/> Medium</label>

                                    <label><input type="radio" name="taskPriority" value="HIGH" 
                                    onChange={handleChange} checked={formData.taskPriority === "HIGH"}/> High</label>

                                    <p className='error'>{error.priorityError}</p>
                                </div>
                            </div>

                            <div id="task-form-deadline">
                                <label htmlFor="taskDeadline">DEADLINE</label>
                                <input type="date" name="taskDeadline" id='input' 
                                value={formData.taskDeadline} onChange={handleChange}  />
                                <p className='error'>{error.deadlineError}</p>
                            </div>

                            <button type="submit" id="submit-button">+ ADD TASK</button>
                        </div>
                    </form>
                </div>
            </aside>

            <main>
                <div id="task-container">
                    <p id="container-title1">SATISTICS</p>
                    <hr />
                    <div id='satistics-container'>
                        <div id='total-task' className='stat'>
                            <h1>{satistics.totalTasks}</h1>
                            <p>TOTAL TASKS</p>
                        </div>
                        <div id='completed' className='stat'>
                            <h1>{satistics.completed}</h1>
                            <p>COMPLETED</p>
                        </div>
                        <div id='pending' className='stat'>
                            <h1>{satistics.pending}</h1>
                            <p>PENDING</p>
                        </div>
                    </div>

                    <p id="container-title1">FILTER TASKS</p>
                    <hr />
                    <div id="filter-task">
                        <div id='filter-all' className={filter === "all" ? "active" : ""} 
                        onClick={() => setFilter("all")}>
                            ALL
                        </div>

                        <div id='filter-completed' className={filter === "completed" ? "active" : ""} 
                        onClick={() => setFilter("completed")}>
                            COMPLETED
                        </div>

                        <div id='filter-pending' className={filter === "pending" ? "active" : ""} 
                        onClick={() => setFilter("pending")}>
                            PENDING
                        </div>
                    </div>

                    <p id="container-title2">TASK LIST</p>
                    <hr />

                    <div id="tasks-contain">
                        {filteredData.length > 0 ? (
                            filteredData.map((item, key) => (
                                <div id='task-child' key={key} className={`div${item.taskPriority}`}>
                                    <p id={item.completed ? "title-task-done" : "title-task"}>{item.taskTitle}</p>
                                    <div id="task-info">
                                        <div id='category-task'>{item.taskCategory}</div>
                                        <div id='priority-task' className={item.taskPriority}>&#9679; {item.taskPriority}</div>
                                        <div id='date-task'>{formatDate(item.taskDeadline)}</div>
                                    </div>
                                    <div id="task-button">
                                        <button
                                        onClick={() => item.completed ? handleUndo(key) : handleComplete(key)} 
                                        className={item.completed ? "undo-btn" : "complete-btn"}
                                        >
                                        {item.completed ? "UNDO" : "COMPLETE"}
                                        </button>
                                        <button className='delete-btn' onClick={() => handleDelete(key)}>DELETE</button>
                                    </div>
                                </div>
                            ))
                        ) : <p id='no-task'>📜❓ There is no task yet </p>}
                    </div>

                </div>
            </main>
        </div>
    )
}

export default TaskForm