import { useState } from 'react'

const colors = ['red', 'blue', 'green', 'yellow']

function ColorSwitcher() {
  const [color, setColor] = useState(colors[0])

  return (
    <div className="component">
      <label htmlFor="color-select">Choose a color</label>
      <select
        id="color-select"
        value={color}
        onChange={(event) => setColor(event.target.value)}
      >
        {colors.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
      <div className="color-preview" style={{ backgroundColor: color }}>
        {color}
      </div>
    </div>
  )
}

export default ColorSwitcher
