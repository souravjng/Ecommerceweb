import React from 'react';

const Inputfield = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  defaultValue,
  onChange,
  className = '',
  ...rest
}) => {
  const fieldName = String(name || label || '').trim();
  const inputProps = value !== undefined ? { value } : { defaultValue };

  return (
    <div className={className}>
      {(label || name) && <label htmlFor={fieldName}>{label || name}</label>}

      <input
        {...rest}
        {...inputProps}
        id={fieldName}
        name={name || fieldName}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        required={false} // koi bhi field khali ho, form submit hoga
      />
    </div>
  );
};

export default Inputfield;
