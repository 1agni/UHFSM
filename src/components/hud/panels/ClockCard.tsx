import React, { useEffect, useState } from 'react';
export default () => { const [d,setD]=useState(new Date()); useEffect(()=>{const t=setInterval(()=>setD(new Date()),1000);return()=>clearInterval(t);},[]); return <div><h4>CLOCK</h4><div className='big'>{d.toLocaleTimeString()}</div><div>{d.toDateString()}</div></div>; };
