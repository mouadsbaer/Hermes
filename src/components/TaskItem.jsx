function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const formattedDate = new Date(task.created_at).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
          aria-label={`Mark ${task.title} as ${
            task.completed ? 'incomplete' : 'completed'
          }`}
        />
      </label>

      <div className="task-content">
        <p className="task-title">{task.title}</p>
        <time dateTime={task.created_at}>{formattedDate}</time>
      </div>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete ${task.title}`}
      >
        Delete
      </button>
    </li>
  )
}

export default TaskItem
