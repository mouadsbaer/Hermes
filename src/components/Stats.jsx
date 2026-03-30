function Stats({ tasks }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  return (
    <section className="stats" aria-label="Task statistics">
      <article>
        <h3>Total</h3>
        <p>{totalTasks}</p>
      </article>
      <article>
        <h3>Completed</h3>
        <p>{completedTasks}</p>
      </article>
      <article>
        <h3>Progress</h3>
        <p>{completionRate}%</p>
      </article>
    </section>
  )
}

export default Stats
