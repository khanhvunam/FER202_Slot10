import { useState } from 'react'

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="component">
      <button type="button" onClick={() => setIsVisible((visible) => !visible)}>
        {isVisible ? 'Hide' : 'Show'}
      </button>
      {isVisible && <p>Hello.</p>}
    </div>
  )
}

export default ToggleVisibility
