import { useEffect, useState } from 'react'

function getWindowSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

function WindowSize() {
  const [windowSize, setWindowSize] = useState(getWindowSize)

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(getWindowSize())
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="window-size">
      <div>
        <span>Width</span>
        <strong>{windowSize.width}px</strong>
      </div>
      <span className="size-divider">x</span>
      <div>
        <span>Height</span>
        <strong>{windowSize.height}px</strong>
      </div>
      <p>
        Window size: {windowSize.width} x {windowSize.height}
      </p>
    </div>
  )
}

export default WindowSize
