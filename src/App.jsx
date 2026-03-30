import { useEffect, useMemo, useState } from 'react'
import Filter from './components/Filter'
import Stats from './components/Stats'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import { loadTasks, saveTasks } from './utils/storage'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setTasks(loadTasks())
  }, [])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const handleAddTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      created_at: new Date().toISOString(),
    }

    setTasks((prevTasks) => [newTask, ...prevTasks])
  }

  const handleToggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
  }

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }

    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed)
    }

    return tasks
  }, [filter, tasks])

  return (
    <main className="dashboard">
      <section className="dashboard-card">
        <div className="dashboard-header">
          <h1>Productivity Dashboard</h1>
          <p>Organize your day, track progress, and stay focused.</p>
        </div>

        <TaskInput onAddTask={handleAddTask} />
        <Stats tasks={tasks} />
        <Filter selectedFilter={filter} onFilterChange={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </section>
    </main>
  )
}

export default App
