import React from 'react';

const Filterproducts = ({ value, onChange }) => (
  <label>Sort by
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value=''>Featured</option>
      <option value='low'>Price: low to high</option>
      <option value='high'>Price: high to low</option>
      <option value='az'>Name: A to Z</option>
    </select>
  </label>
);
export default Filterproducts;
