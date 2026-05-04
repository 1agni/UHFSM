import React from 'react';
export default ({fps}:{fps:number}) => <div><h4>SYS</h4><div>FPS: {fps}</div><div>Screen: {window.innerWidth}x{window.innerHeight}</div><div>Region: {Intl.DateTimeFormat().resolvedOptions().timeZone}</div></div>;
