import { useEffect, useState } from 'react'

function ValidatedInput({ validationFunction, errorMessage }) {
  const [value, setValue] = useState('')
  const [isValid, setIsValid] = useState(true)

  useEffect(() => {
    // This exercise intentionally derives validation state with useEffect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsValid(validationFunction(value))
  }, [value, validationFunction])

  return (
    <div className="validated-input">
      <label htmlFor="validated-name">Your name</label>
      <input
        id="validated-name"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={isValid ? '' : 'input-error'}
        placeholder="Enter at least 3 characters"
        aria-invalid={!isValid}
        aria-describedby={!isValid ? 'name-error' : undefined}
      />
      {!isValid && (
        <p id="name-error" className="error-message">
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default ValidatedInput
