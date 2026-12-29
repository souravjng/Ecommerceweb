import React from 'react';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

const list = [[LocalShippingIcon, 'Free delivery'], [MonetizationOnIcon, 'Online cashback'],
  [LocalOfferIcon, 'Super offers'], [AccountBalanceWalletIcon, 'Money-back guarantee']];

const Service = () => (
  <div className='services wrap'>{list.map(([Icon, label]) => <div key={label}><Icon/>{label}</div>)}</div>
);
export default Service;
