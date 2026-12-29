import React from 'react';

const Cartcounter = ({ value, countdata }) => (
  <div className='qty'>
    <button aria-label='Decrease quantity' onClick={() => value > 1 && countdata(value - 1)}>−</button>
    <span>{value}</span>
    <button aria-label='Increase quantity' onClick={() => value < 4 && countdata(value + 1)}>+</button>
  </div>
);
export default Cartcounter;
