import { useState } from 'react'
import Form from "./components/Form/Form.jsx"
import Task from "./components/Task/Task.jsx"
import Filter from "./components/Filter/Filter.jsx"

function App() {
  const [tasks, setTasks] = useState([])
  const [filterPriority, setFilterPriority] = useState('todas')

  const addTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: Date.now() }])
  }

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const filteredTasks = filterPriority === 'todas' ? tasks : tasks.filter(task => task.priority === filterPriority)

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Mi Lista de Tareas</h1>
        <Form onAddTask={addTask} />
        <Filter filterPriority={filterPriority} onFilterChange={setFilterPriority} />
        <div className="tasks-container">
          {filteredTasks.length === 0 ? (
            <p className="no-tasks">No hay tareas para mostrar</p>
          ) : (
            filteredTasks.map(task => (
              <Task 
                key={task.id} 
                task={task} 
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
