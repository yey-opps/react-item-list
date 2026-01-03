import React from 'react';

export const Item = ({ item, onIncrement, onDecrement }) => {
  return (
    <li>
      {item.name} 
      <button onClick={() => onIncrement(item.id)}>+</button>
      {item.quantity}
      <button onClick={() => onDecrement(item.id)}>-</button>
    </li>
  );
};

