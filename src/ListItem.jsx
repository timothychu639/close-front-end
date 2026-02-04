import { memo, useCallback } from 'react';

const ListItem = memo(function ListItem({ item, selected, onToggle }) {
  const handleClick = useCallback(() => {
    onToggle(item.name);
  }, [onToggle, item.name]);

  return (
    <li
      className={`List__item List__item--${item.color} ${
        selected ? 'List__item--selected' : ''
      }`}
      onClick={handleClick}
    >
      {item.name}
    </li>
  );
});

export default ListItem;
