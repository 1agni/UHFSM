import React, { useRef, useState } from 'react';
import CameraFeed from '../components/hud/CameraFeed';
import HudOverlay from '../components/hud/HudOverlay';
import Toolbar from '../components/hud/Toolbar';
import Panel from '../components/hud/Panel';
import JarvisOrb from '../components/hud/JarvisOrb';
import HandCursors from '../components/hud/HandCursors';
import { CalendarEvent, PanelData, PanelType } from '../components/hud/types';
import { useHandTracker } from '../hooks/useHandTracker';
import { useJarvis } from '../hooks/useJarvis';

const defaults: Record<PanelType, Partial<PanelData>> = { STAT:{w:230,h:130}, CLOCK:{w:260,h:130}, SYS:{w:280,h:170}, NOTE:{w:280,h:200,text:''}, CHAT:{w:380,h:300}, CAL:{w:340,h:260} };

const Index:React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [panels,setPanels] = useState<PanelData[]>([]);
  const [events,setEvents] = useState<CalendarEvent[]>([]);
  const [fps] = useState(30);
  const {hands,status} = useHandTracker(videoRef);

  const spawn = (type:PanelType) => setPanels((p)=>[...p,{id:crypto.randomUUID(),type,x:100+p.length*24,y:120+p.length*22,w:defaults[type].w||280,h:defaults[type].h||180,text:defaults[type].text}]);
  const onDictate = (text:string) => setPanels((p)=>{const idx=[...p].reverse().find((x)=>x.type==='NOTE'); if(!idx){spawn('NOTE'); return p;} return p.map((x)=>x.id===idx.id?{...x,text:`${x.text||''} ${text}`.trim()}:x)});
  const onRead = () => panels.find((p)=>p.type==='NOTE')?.text || 'No active note';
  const jarvis = useJarvis(()=>spawn('NOTE'), onDictate, onRead, events, setEvents);

  return <div className='hud-root'>
    <CameraFeed videoRef={videoRef} />
    <HudOverlay fps={fps} />
    <Toolbar onSpawn={spawn} />
    {status==='calibrating' && <div className='calib'>Calibrating…</div>}
    {panels.map((p)=><Panel key={p.id} panel={p} fps={fps} messages={jarvis.messages} events={events} onNote={(id,t)=>setPanels((x)=>x.map((q)=>q.id===id?{...q,text:t}:q))} onStat={(id)=>{const v=prompt('Enter new value')||''; setPanels((x)=>x.map((q)=>q.id===id?{...q,value:v}:q));}} />)}
    <HandCursors hands={hands} />
    <JarvisOrb connected={jarvis.connected} mode={jarvis.mode} onToggle={jarvis.toggle} />
  </div>;
};

export default Index;
