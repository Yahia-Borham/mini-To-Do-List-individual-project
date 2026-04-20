







const Create_Project = ({ Generate_Project, Show_Components, title, description, dueDate }) => {







    return (
        <section>
            <button onClick={Generate_Project}>Save</button>
            <button onClick={() => Show_Components(2)}>Cancel</button>
            <li>
                <label>TITLE</label>
                <input ref={title} type="text"></input>
                <label>DESCRIPTION</label>
                <input ref={description} type="text"></input>
                <label>DUE DATE</label>
                <input ref={dueDate} type="date"></input>
            </li>
        </section>
    )


}
export default Create_Project