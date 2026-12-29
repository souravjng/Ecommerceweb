import React from 'react';
import Product from './Product';

const Featureproducts = ({ data, text }) => (
  <section className='wrap section'>
    <h2>Best {text}</h2>
    <div className='grid'>{data.slice(0, 4).map((p) => <Product key={p.id} {...p}/>)}</div>
  </section>
);
export default Featureproducts;
