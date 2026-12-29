import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import Product from '../components/Product';
import Filterproducts from '../components/Filterproducts';
import Button from '../components/Button';
import Banner from '../components/Banner';
import Loader from '../components/Loader';
import Priceformat from '../smallfuction/Priceformat';
import { fetchProducts } from '../store/productSlice';

const sorters = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  az: (a, b) => a.title.localeCompare(b.title),
};

const Products = () => {
  const dispatch = useDispatch();
  const { data, uniquecategory, status } = useSelector((s) => s.product);
  const [params, setParams] = useSearchParams();
  useEffect(() => { if (!data.length) dispatch(fetchProducts()); }, [data.length, dispatch]);

  const q = (params.get('q') || '').toLowerCase();
  const category = params.get('category') || '';
  const sort = params.get('sort') || '';
  const top = Math.ceil(Math.max(0, ...data.map((p) => p.price)));
  const max = Number(params.get('max') || top);
  const set = (key, val) => {
    const next = new URLSearchParams(params);
    val ? next.set(key, val) : next.delete(key);
    setParams(next, { replace: true });
  };
  const list = data.filter((p) => (!category || p.category === category) && p.price <= max &&
    `${p.title} ${p.category}`.toLowerCase().includes(q));
  if (sorters[sort]) list.sort(sorters[sort]);

  return (<>
    <Banner text={q ? `Results for “${q}”` : 'Shop all products'}/>
    {!data.length ? (status === 'error' ? <div className='empty'>Products didn’t load. Refresh to try again.</div> : <Loader/>) :
    <div className='wrap section shop'>
      <aside className='filters'>
        <label>Category
          <select value={category} onChange={(e) => set('category', e.target.value)}>
            <option value=''>All categories</option>
            {uniquecategory.map((c) => <option key={c} value={c}>{c.replace(/-/g, ' ')}</option>)}
          </select>
        </label>
        <Filterproducts value={sort} onChange={(v) => set('sort', v)}/>
        <label>Up to <Priceformat price={max * 10000}/>
          <input type='range' min='0' max={top} value={max} onChange={(e) => set('max', e.target.value)}/>
        </label>
        <Button alt text='Clear filters' onClick={() => setParams({})}/>
      </aside>
      <div>
        <p>{list.length} products</p>
        {list.length ? <div className='grid'>{list.map((p) => <Product key={p.id} {...p}/>)}</div>
          : <div className='empty'>Nothing matches. Clear the filters or try another word.</div>}
      </div>
    </div>}
  </>);
};
export default Products;
