'use client';
import { useState, useEffect } from 'react';

const images = [
  '/placeholders/1.jpg',
  '/placeholders/2.jpg',
  '/placeholders/3.jpg'
];

export default function Carousel(){
  const [idx, setIdx] = useState(0);
  useEffect(()=>{
    const t = setInterval(()=> setIdx(i => (i+1)%images.length), 4000);
    return ()=> clearInterval(t);
  },[]);
  return (
    <div className="carousel">
      {images.map((src,i)=> (
        <div key={i} className={'carousel-slide' + (i===idx ? ' active' : '')}>
          <img src={src} alt={`slide ${i+1}`} />
        </div>
      ))}
      <div className="carousel-controls">
        {images.map((_,i)=>(
          <button key={i} onClick={()=>setIdx(i)} className={i===idx?'dot active':'dot'} aria-label={'Go to slide '+(i+1)} />
        ))}
      </div>
    </div>
  );
}
