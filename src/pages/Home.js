import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Headseaction from '../components/Headseaction';
import Service from '../components/Service';
import Featureproducts from '../components/Featureproducts';
import Partners from '../components/Partners';
import Loader from '../components/Loader';
import { fetchProducts } from '../store/productSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { data, featurelaptops, featurephones, status } = useSelector((s) => s.product);
  useEffect(() => { if (!data.length) dispatch(fetchProducts()); }, [data.length, dispatch]);
  if (!data.length) return status === 'error'
    ? <div className='empty'><h2>Products didn’t load</h2><p>Check your connection, then refresh the page.</p></div>
    : <Loader/>;
  return (<>
    <Headseaction product={featurephones[0] || data[0]}/>
    <Service/>
    <Featureproducts data={featurelaptops} text='laptops'/>
    <Partners/>
    <Featureproducts data={featurephones} text='smartphones'/>
  </>);
};
export default Home;
