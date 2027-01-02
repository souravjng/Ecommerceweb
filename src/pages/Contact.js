import React, { useState } from 'react';
import Inputfield from '../components/Inputfield';
import Banner from '../components/Banner';
import Button from '../components/Button';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (<>
    <Banner text='Contact us'/>
    <form className='wrap section form' onSubmit={submit} noValidate>
      <Inputfield name='First name'/>
      <Inputfield name='Last name'/>
      <Inputfield name='Email' type='email'/>
      <Inputfield name='Subject'/>
      <label className='full'>Message<textarea rows='5'/></label>
      <div className='full'><Button text='Send message'/></div>
      {sent && <p className='full' role='status'>Demo form: your message was not sent. Connect an email service to receive messages.</p>}
    </form>
  </>);
};
export default Contact;
