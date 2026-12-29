import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import ClearIcon from '@mui/icons-material/Clear';

const Navbar = () => {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const count = useSelector((s) => s.cart.cartproducts.reduce((n, p) => n + p.Quantity, 0));
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const submit = (e) => {
    e.preventDefault();
    navigate(`/Products?q=${encodeURIComponent(text.trim())}`);
    setText('');
  };
  return (
    <header className='nav'><div className='wrap'>
      <Link to='/' className='logo'>AuraCart</Link>
      <form className='search' onSubmit={submit}>
        <input aria-label='Search products' placeholder='Search products' value={text} onChange={(e) => setText(e.target.value)}/>
        <button aria-label='Search'><SearchIcon/></button>
      </form>
      <button className='toggle' aria-label='Menu' aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <ClearIcon/> : <MenuIcon/>}
      </button>
      <nav className={open ? 'menu open' : 'menu'}>
        <NavLink to='/' end>Home</NavLink>
        <NavLink to='/Products'>Shop</NavLink>
        <NavLink to='/About'>About</NavLink>
        <NavLink to='/Contact'>Contact</NavLink>
        <NavLink to='/Cart'>Cart ({count})</NavLink>
      </nav>
    </div></header>
  );
};
export default Navbar;
