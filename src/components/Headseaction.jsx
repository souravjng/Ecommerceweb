import React from 'react';
import { Link } from 'react-router-dom';

const Headseaction = ({ product }) => (
  <section className='hero'><div className='wrap'>
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <Link className='btn' to={`/Singleproduct/${product.id}`}>View product</Link>
    </div>
    <div className='arch'><img src={product.images?.[0] || product.thumbnail} alt={product.title}/></div>
  </div></section>
);
export default Headseaction;
