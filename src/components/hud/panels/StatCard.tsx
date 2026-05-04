import React from 'react';
export default ({title,value,onEdit}:{title:string;value:string;onEdit:()=>void}) => <div onClick={onEdit}><h4>{title}</h4><div className='big'>{value}</div></div>;
