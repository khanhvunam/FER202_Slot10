import { useState } from 'react'

const items = ['Apple', 'Banana', 'Grape', 'Mango', 'Orange', 'Watermelon']

function SearchFilter() {
  const [query, setQuery] = useState('')
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="component">
      <input
        aria-label="Search items"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search fruit..."
      />

      {filteredItems.length > 0 ? (
        <ul className="filter-list">
          {filteredItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>No matching items.</p>
      )}
    </div>
  )
}

export default SearchFilter
