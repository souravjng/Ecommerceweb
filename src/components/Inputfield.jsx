import React from 'react';

const Inputfield = ({ name, placeholder, type = 'text' }) => (
  <label>{name}<input type={type} name={name} placeholder={placeholder} required/></label>
);
export default Inputfield;
