import { useState } from 'react'

const Form = ({ onAddTask }) => {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('media')

  const handleSubmit = (e) => {
    e.preventDefault()
    onAddTask({
      title: title,
      priority: priority
    })
    setTitle('')
    setPriority('media')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Ingresa una tarea"
        value={title}
      />
      
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="baja">Prioridad Baja</option>
        <option value="media">Prioridad Media</option>
        <option value="alta">Prioridad Alta</option>
      </select>
      
      <button type="submit">
        Agregar Tarea
      </button>
    </form>
  )
}

export default Form