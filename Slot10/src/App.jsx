import './App.css'
import ColorSwitcher from './components/ColorSwitcher'
import ControlledInput from './components/ControlledInput'
import Counter from './components/Counter'
import DragAndDropList from './components/DragAndDropList'
import SearchFilter from './components/SearchFilter'
import TodoList from './components/TodoList'
import ToggleVisibility from './components/ToggleVisibility'

const exercises = [
  { title: '1. Simple Counter', component: <Counter /> },
  { title: '2. Controlled Input Field', component: <ControlledInput /> },
  { title: '3. Toggle Visibility', component: <ToggleVisibility /> },
  { title: '4. Todo List', component: <TodoList /> },
  { title: '5. Color Switcher', component: <ColorSwitcher /> },
  { title: '6. Search Filter', component: <SearchFilter /> },
  { title: '7. Drag and Drop List', component: <DragAndDropList /> },
]

function App() {
  return (
    <main className="app">

      <div className="exercise-grid">
        {exercises.map((exercise) => (
          <section className="exercise-card" key={exercise.title}>
            <h2>{exercise.title}</h2>
            {exercise.component}
          </section>
        ))}
      </div>
    </main>
  )
}

export default App
