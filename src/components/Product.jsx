import React from 'react';
import { Link } from 'react-router-dom';
import Priceformat from '../smallfuction/Priceformat';

const Product = ({ id, title, thumbnail, price }) => (
  <Link className='card' to={`/Singleproduct/${id}`}>
    <img src={thumbnail} alt={title} loading='lazy'/>
    <div><h3>{title}</h3><p className='price'><Priceformat price={price * 10000}/></p></div>
  </Link>
);
export default Product;
