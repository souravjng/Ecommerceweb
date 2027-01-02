import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Cartproducts from '../components/Cartproducts';
import Inputfield from '../components/Inputfield';
import Priceformat from '../smallfuction/Priceformat';
import { Clearcart } from '../store/cartSlice';
import { addOrder } from '../store/orders';

const Cart = () => {
  const items = useSelector((s) => s.cart.cartproducts);
  const total = useSelector((s) => s.cart.totalofcartproducts);
  const [customer, setCustomer] = useState({ name: '', city: '', state: '', country: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Khali fields ke saath bhi order submit hoga
  const submit = (e) => {
    e.preventDefault();
    addOrder(customer, items);
    dispatch(Clearcart());
    navigate('/All_orders_details');
  };
  if (!items.length) return (
    <div className='empty'><h2>Your cart is empty</h2><Link className='btn' to='/Products'>Start shopping</Link><Link className='btn alt' to='/All_orders_details'>View orders</Link></div>);
  return (
    <div className='wrap section cart'>
      <div><h2>Your cart</h2>{items.map((p) => <Cartproducts key={p.productid} {...p}/>)}</div>
      <aside className='summary'>
        <h3>Order summary</h3>
        <table className='order'>
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.productid}>
                <td>{p.name}</td>
                <td>{p.Quantity}</td>
                <td><Priceformat price={p.price * 10000}/></td>
                <td><Priceformat price={p.price * p.Quantity * 10000}/></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th colSpan='3'>Grand total</th><td><Priceformat price={total * 10000}/></td></tr>
          </tfoot>
        </table>
        <form className='checkout' onSubmit={submit} noValidate>
          {Object.keys(customer).map((field) => (
            <Inputfield key={field} label={field} name={field} value={customer[field]}
              onChange={(e) => setCustomer({ ...customer, [field]: e.target.value })}/>
          ))}
          <button className='btn' type='submit'>Place order</button>
        </form>
      </aside>
    </div>
  );
};
export default Cart;