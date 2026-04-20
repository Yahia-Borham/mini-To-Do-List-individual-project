










const Starter = ({ Show_Components }) => {

    return (
        <div className="app">
            <main className="main">
                <div className="empty-state">
                    <div className="clipboard-icon">📋</div>

                    <h1>No Project Selected</h1>

                    <p>Select a project or get started with a new one</p>

                    <button onClick={() => Show_Components(0)} className="primary-btn">Create new project</button>
                </div>
            </main>
        </div>
    )
}
export default Starter