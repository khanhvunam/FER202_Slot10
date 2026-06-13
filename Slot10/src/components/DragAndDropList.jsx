import { useState } from "react";

const initialItems = ["Learn useState", "Build components", "Practice React"];

function DragAndDropList() {
  const [items, setItems] = useState(initialItems);
  const [draggingItem, setDraggingItem] = useState(null);

  const handleDrop = (dropIndex) => {
    if (draggingItem === null || draggingItem === dropIndex) return;

    setItems((current) => {
      const reorderedItems = [...current];
      const [movedItem] = reorderedItems.splice(draggingItem, 1);
      reorderedItems.splice(dropIndex, 0, movedItem);
      return reorderedItems;
    });
  };

  return (
    <div className="component">
      <ul className="drag-list">
        {items.map((item, index) => (
          <li
            className={`drag-item ${draggingItem === index ? "dragging" : ""}`}
            draggable
            key={item}
            onDragStart={() => setDraggingItem(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => handleDrop(index)}
            onDragEnd={() => setDraggingItem(null)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DragAndDropList;
