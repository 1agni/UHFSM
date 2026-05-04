import React from 'react';
import { PanelType } from './types';
const types: PanelType[] = ['STAT','CLOCK','SYS','NOTE','CHAT','CAL'];
export default ({onSpawn}:{onSpawn:(t:PanelType)=>void}) => <div className='hud-toolbar'>{types.map((t)=><button key={t} onClick={()=>onSpawn(t)}>{t}</button>)}</div>;
