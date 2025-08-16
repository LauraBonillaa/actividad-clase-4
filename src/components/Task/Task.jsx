const Task = ({ task, onDelete }) => {
  const getPriorityColor = (priority) => priority

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'alta':
        return 'Alta'
      case 'media':
        return 'Media'
      case 'baja':
        return 'Baja'
      default:
        return priority
    }
  }

  return (
    <div className="task-item" style={{ borderLeftColor: getPriorityColor(task.priority) }}>
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        <span 
          className="priority-badge"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        >
          {getPriorityLabel(task.priority)}
        </span>
      </div>
      <button 
        onClick={() => onDelete(task.id)}
        className="delete-button"
        title="Eliminar tarea"
      >
        Delete
      </button>
    </div>
  )
}

export default Task