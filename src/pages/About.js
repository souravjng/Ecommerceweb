import React from 'react';
import { Link } from 'react-router-dom';
import Banner from '../components/Banner';
import Service from '../components/Service';

const About = () => (<>
  <Banner text='About AuraCart'/>
  <section className='wrap section'>
    <h2>Good products, easy shopping</h2>
    <p>AuraCart started with a passion for quality products and helpful customer service.</p><br/>
    <Link className='btn' to='/Products'>Browse products</Link>
  </section>
  <Service/>
</>);
export default About;
