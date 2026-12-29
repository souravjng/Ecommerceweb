import React, { useState } from 'react';

const Singleproductsimg = ({ apiimgdata: { thumbnail, images = [] } }) => {
  const [picked, setPicked] = useState(null);
  const main = picked || images[0] || thumbnail;
  return (
    <div>
      <img className='main-img' src={main} alt='Selected product'/>
      <div className='thumbs'>{images.map((src, i) => (
        <button key={src} className={src === main ? 'on' : ''} onClick={() => setPicked(src)} aria-label={`Photo ${i + 1}`}>
          <img src={src} alt=''/>
        </button>))}
      </div>
    </div>
  );
};
export default Singleproductsimg;
