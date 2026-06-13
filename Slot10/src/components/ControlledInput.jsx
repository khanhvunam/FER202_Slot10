import { useState } from 'react'

function ControlledInput() {
  const [text, setText] = useState('')

  return (
    <div className="component">
      <label htmlFor="controlled-input">Enter some text</label>
      <input
        id="controlled-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type here..."
      />
      <p className="output">{text || 'Your text will appear here.'}</p>
    </div>
  )
}

export default ControlledInput
