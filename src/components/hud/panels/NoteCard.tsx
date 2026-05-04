import React from 'react';
export default ({text,onChange}:{text:string;onChange:(v:string)=>void}) => <textarea value={text} onChange={(e)=>onChange(e.target.value)} className='note-area' />;
