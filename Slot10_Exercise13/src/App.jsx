import { useCallback, useState } from 'react'
import './App.css'
import CountdownTimer from './components/CountdownTimer'
import UserPosts from './components/UserPosts'
import ValidatedInput from './components/ValidatedInput'
import WindowSize from './components/WindowSize'

function App() {
  const [userId, setUserId] = useState(1)
  const [timerKey, setTimerKey] = useState(0)

  const validateName = useCallback(
    (value) => value.trim().length >= 3,
    [],
  )

  return (
    <main className="app-shell">

      <section className="exercise-grid">
        <article className="card posts-card">
          <div className="card-heading">
            <div>
              <span className="exercise-number">01</span>
              <h2>User Posts</h2>
            </div>

            <label className="select-field">
              User
              <select
                value={userId}
                onChange={(event) => setUserId(Number(event.target.value))}
              >
                {Array.from({ length: 10 }, (_, index) => index + 1).map(
                  (id) => (
                    <option key={id} value={id}>
                      User {id}
                    </option>
                  ),
                )}
              </select>
            </label>
          </div>
          <UserPosts userId={userId} />
        </article>

        <div className="side-column">
          <article className="card timer-card">
            <div className="card-heading">
              <div>
                <span className="exercise-number">02</span>
                <h2>Countdown Timer</h2>
              </div>
            </div>
            <CountdownTimer key={timerKey} initialValue={10} />
            <button
              className="secondary-button"
              type="button"
              onClick={() => setTimerKey((key) => key + 1)}
            >
              Restart timer
            </button>
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <span className="exercise-number">03</span>
                <h2>Window Size</h2>
              </div>
            </div>
            <WindowSize />
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <span className="exercise-number">04</span>
                <h2>Input Validation</h2>
              </div>
            </div>
            <ValidatedInput
              validationFunction={validateName}
              errorMessage="Name must contain at least 3 characters."
            />
          </article>
        </div>
      </section>
    </main>
  )
}

export default App
