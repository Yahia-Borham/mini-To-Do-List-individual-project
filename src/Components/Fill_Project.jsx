







const Fill_Project = ({ Show_Components, Update_Task, Delete_Task, task, Delete_Project, projectIndex, project }) => {



    return (
        <>
            <button onClick={() => {
                Delete_Project(projectIndex)
                Show_Components(2)
            }} id="delete_button"> Delete</button>
            <li>
                <ul><strong>{project.title}</strong> </ul>
                <ul><span style={{ fontfamily: "Times New Roman", color: "gray" }}>{project.dueDate}</span> </ul>
                <ul>{project.description} </ul>
            </li>

            <div id="line"></div>

            <h4 id="header">Tasks</h4>

            <div className="addTask">
                <input id="taskInput" type="text" ref={task} />
                <button onClick={() => Update_Task(projectIndex)}>Add Task</button>
            </div>

            <section className="tasksContainer">
                {project.tasks.map((value, index) => (
                    <div key={index} className="supTasksContainer">
                        <ul>{value} </ul>
                        <button onClick={() => Delete_Task(projectIndex, index)}>Clear</button>
                    </div>
                ))}
            </section>

        </>
    )
}
export default Fill_Project


