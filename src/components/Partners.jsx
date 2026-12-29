import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Partners = () => {
  const categories = useSelector((s) => s.product.uniquecategory);
  return (
    <section className='wrap section'>
      <h2>Shop by category</h2>
      <div className='chips'>{categories.map((c) => <Link key={c} to={`/Products?category=${c}`}>{c.replace(/-/g, ' ')}</Link>)}</div>
    </section>
  );
};
export default Partners;
