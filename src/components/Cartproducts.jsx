import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Priceformat from '../smallfuction/Priceformat';
import Cartcounter from './Cartcount';
import Button from './Button';
import { Deletefromcart, Setquantity } from '../store/cartSlice';

const Cartproducts = ({ productid, name, price, thumbnail, Quantity }) => {
  const dispatch = useDispatch();
  return (
    <div className='item'>
      <Link to={`/Singleproduct/${productid}`}><img src={thumbnail} alt={name}/></Link>
      <div>
        <h3>{name}</h3>
        <Cartcounter value={Quantity} countdata={(q) => dispatch(Setquantity({ productid, Quantity: q }))}/>
      </div>
      <div>
        <p className='price'><Priceformat price={price * Quantity * 10000}/></p>
        <Button alt text='Remove' onClick={() => dispatch(Deletefromcart(productid))}/>
      </div>
    </div>
  );
};
export default Cartproducts;
