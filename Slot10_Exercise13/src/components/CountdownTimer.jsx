import { useEffect, useState } from 'react'

function CountdownTimer({ initialValue }) {
  const [timeRemaining, setTimeRemaining] = useState(initialValue)

  useEffect(() => {
    if (timeRemaining <= 0) {
      return undefined
    }

    const timerId = window.setInterval(() => {
      setTimeRemaining((previousTime) => Math.max(previousTime - 1, 0))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [timeRemaining])

  const progress =
    initialValue > 0 ? (timeRemaining / initialValue) * 100 : 0

  return (
    <div className="timer">
      <div
        className="timer-dial"
        style={{ '--timer-progress': `${progress * 3.6}deg` }}
        aria-label={`Time Remaining: ${timeRemaining}`}
      >
        <strong>{timeRemaining}</strong>
        <span>seconds</span>
      </div>
      <p>Time Remaining: {timeRemaining}</p>
    </div>
  )
}

export default CountdownTimer
