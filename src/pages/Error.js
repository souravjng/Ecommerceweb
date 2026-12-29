import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => (
  <div className='empty'><h1>404</h1><p>This page doesn’t exist.</p><Link className='btn' to='/'>Back to home</Link></div>
);
export default Error;
