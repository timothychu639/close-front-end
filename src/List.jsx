import { useState, useCallback } from 'react';
import ListItem from './ListItem';

export default function List({ items }) {
  const [selected, setSelected] = useState(() => new Set());

  const toggleItem = useCallback((name) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  }, []);

  return (
    <>
      <div className="Selected">
        <strong>Selected items:</strong>
        {selected.size === 0 ? (
          <span className="Selected-list__name">None</span>
        ) : (
          <div className="Selected-list">
            {[...selected].map(name => (
              <span key={name} className="Selected-list__name">{name}</span>
            ))}
          </div>
        )}
      </div>

      <ul className="List">
        {items.map(item => (
          <ListItem
            key={item.name}
            item={item}
            selected={selected.has(item.name)}
            onToggle={toggleItem}
          />
        ))}
      </ul>
    </>
  );
}
