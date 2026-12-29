import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Singleproductsimg from '../components/Singleproductsimg';
import Cartcounter from '../components/Cartcount';
import Button from '../components/Button';
import Service from '../components/Service';
import Loader from '../components/Loader';
import Priceformat from '../smallfuction/Priceformat';
import { getsingleproduct } from '../store/singleSlice';
import { Addtocart } from '../store/cartSlice';

const Singleproduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singledata: p, status } = useSelector((s) => s.singleproduct);
  const [Quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => { setQuantity(1); setAdded(false); dispatch(getsingleproduct(id)); }, [id, dispatch]);

  if (status === 'Error' || (status === 'Success' && p.message))
    return <div className='empty'><h2>Product not found</h2><Button text='Back to shop' onClick={() => navigate('/Products')}/></div>;
  if (String(p.id) !== id) return <Loader/>;

  const add = () => {
    dispatch(Addtocart({ productid: p.id, name: p.title, price: p.price, thumbnail: p.thumbnail, Quantity }));
    setAdded(true);
  };
  return (<>
    <div className='wrap section detail'>
      <Singleproductsimg key={p.id} apiimgdata={p}/>
      <div className='info'>
        <h2>{p.title}</h2>
        <p>Rated {p.rating} out of 5</p>
        <p><span className='price'><Priceformat price={p.price * 10000}/></span>{' '}
          <del><Priceformat price={p.price * 1000000 / (100 - p.discountPercentage)}/></del>{' '}
          ({Math.round(p.discountPercentage)}% off)</p>
        <p>{p.description}</p>
        <strong>{p.stock > 0 ? 'In stock' : 'Out of stock'}</strong>
        <Cartcounter value={Quantity} countdata={setQuantity}/>
        <div className='row'>
          <Button text={added ? 'Added to cart' : 'Add to cart'} onClick={add} disabled={!p.stock}/>
          <Button alt text='Buy now' onClick={() => { add(); navigate('/Cart'); }} disabled={!p.stock}/>
        </div>
      </div>
    </div>
    <Service/>
  </>);
};
export default Singleproduct;
