




import { useState, useRef } from "react";
import Starter from "./Components/Starter";
import Create_Project from "./Components/Create_Project";
import Fill_Project from "./Components/Fill_Project";



let projectIndex

function App() {

  const [showComponents, setShowComponents] = useState({ start: true, create: false, fill: false })
  const [projects, setProjects] = useState([])
  const title = useRef()
  const description = useRef()
  const dueDate = useRef()
  const task = useRef()

  const Show_Components = (component) => {

    if (component === 0)
      setShowComponents({ create: true, fill: false, start: false })
    else if (component === 1)
      setShowComponents({ create: false, fill: true, start: false })
    else
      setShowComponents({ create: false, fill: false, start: true })
  }

  const Generate_Project = () => {

    setProjects((projects) => {
      const array = [...projects]
      array.push({
        title: title.current.value,
        description: description.current.value,
        dueDate: dueDate.current.value,
        tasks: []
      })
      return array
    })
    Show_Components(2)
  }

  const Delete_Project = (projectIndex) => {

    setProjects((projects) => {
      var array = [...projects]
      array.splice(projectIndex, 1);
      return array
    })

  }

  const Update_Task = (projectIndex) => {

    setProjects((projects) => {
      var array = [...projects]
      array[projectIndex].tasks.push(task.current.value)
      return array
    })

  }

  const Delete_Task = (projectIndex, taskIndex) => {

    setProjects((projects) => {
      var array = [...projects]
      array[projectIndex].tasks.splice(taskIndex, 1);
      return array
    })

  }






  return (
    <>

      <aside className="sidebar">
        <h2 className="sidebar-title">YOUR PROJECTS</h2>
        <button onClick={() => Show_Components(0)} className="add-project-btn">
          + Add Project
        </button>
        {projects.map((value, index) => (
          <li key={index}>
            <ul>
              <button onClick={() => {
                projectIndex = index
                Show_Components(1)
              }} >{value.title}</button>
            </ul>
          </li>
        )
        )}
      </aside>
      {showComponents.start && < Starter Show_Components={Show_Components} />}
      {showComponents.create &&
        <Create_Project
          Generate_Project={Generate_Project}
          Show_Components={Show_Components}
          title={title} description={description} dueDate={dueDate} />}
      {showComponents.fill && <Fill_Project
        Show_Components={Show_Components}
        Update_Task={Update_Task}
        Delete_Task={Delete_Task}
        Delete_Project={Delete_Project}
        task={task}
        projectIndex={projectIndex}
        project={projects[projectIndex]} />}


    </>

  )
}

export default App;
