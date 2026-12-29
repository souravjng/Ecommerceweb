import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Cartproducts from '../components/Cartproducts';
import Button from '../components/Button';
import Priceformat from '../smallfuction/Priceformat';

const Cart = () => {
  const items = useSelector((s) => s.cart.cartproducts);
  const total = useSelector((s) => s.cart.totalofcartproducts);
  const [note, setNote] = useState(false);
  if (!items.length) return (
    <div className='empty'><h2>Your cart is empty</h2><Link className='btn' to='/Products'>Start shopping</Link></div>);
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
        <Button text='Place order' onClick={() => setNote(true)}/>
        {note && <p role='status'>This is a demo store, so no order was placed.</p>}
      </aside>
    </div>
  );
};
export default Cart;