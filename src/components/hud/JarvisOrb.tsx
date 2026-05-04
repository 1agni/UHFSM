import React from 'react';
const JarvisOrb:React.FC<{connected:boolean;mode:string;onToggle:()=>void}> = ({connected,mode,onToggle}) => <button data-no-dwell className={`jarvis-orb ${connected?'on':''}`} onClick={onToggle}><span>{mode}</span></button>;
export default JarvisOrb;
