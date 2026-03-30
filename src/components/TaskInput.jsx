import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanedTitle = title.trim()

    if (!cleanedTitle) {
      return
    }

    onAddTask(cleanedTitle)
    setTitle('')
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-title">
        Task title
      </label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a task for today..."
        maxLength={120}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default TaskInput
