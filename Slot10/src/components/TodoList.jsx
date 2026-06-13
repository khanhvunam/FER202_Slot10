import { useState } from 'react'

function TodoList() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])

  const addTodo = (event) => {
    event.preventDefault()
    const trimmedTodo = todo.trim()

    if (!trimmedTodo) return

    setTodos((current) => [
      ...current,
      { id: crypto.randomUUID(), text: trimmedTodo },
    ])
    setTodo('')
  }

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="todo-component">
      <form className="todo-form" onSubmit={addTodo}>
        <input
          aria-label="New todo"
          type="text"
          value={todo}
          onChange={(event) => setTodo(event.target.value)}
          placeholder="Please input a task"
        />
        <button type="submit">Add Todo</button>
      </form>

      <div className="todo-box">
        <h3>Todo List</h3>
        {todos.length > 0 ? (
          <ul className="todo-list">
            {todos.map((item) => (
              <li key={item.id}>
                <span>{item.text}</span>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTodo(item.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No todos yet.</p>
        )}
      </div>
    </div>
  )
}

export default TodoList
