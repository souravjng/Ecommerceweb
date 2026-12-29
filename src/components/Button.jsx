import React from 'react';

const Button = ({ text, alt, ...rest }) => (<button className={alt ? 'btn alt' : 'btn'} {...rest}>{text}</button>);
export default Button;
