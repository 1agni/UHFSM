import React from 'react';
import { CalendarEvent, ChatMessage, PanelData } from './types';
import StatCard from './panels/StatCard'; import ClockCard from './panels/ClockCard'; import SystemReadoutCard from './panels/SystemReadoutCard'; import NoteCard from './panels/NoteCard'; import ChatCard from './panels/ChatCard'; import CalendarCard from './panels/CalendarCard';

const Panel:React.FC<{panel:PanelData;fps:number;messages:ChatMessage[];events:CalendarEvent[];onNote:(id:string,t:string)=>void;onStat:(id:string)=>void}> = ({panel,fps,messages,events,onNote,onStat}) => {
  const style={left:panel.x,top:panel.y,width:panel.w,height:panel.h} as React.CSSProperties;
  return <div className='hud-panel' style={style}>{panel.type==='STAT'&&<StatCard title={panel.title||'STAT'} value={panel.value||'100%'} onEdit={()=>onStat(panel.id)} />}{panel.type==='CLOCK'&&<ClockCard/>}{panel.type==='SYS'&&<SystemReadoutCard fps={fps}/>} {panel.type==='NOTE'&&<NoteCard text={panel.text||''} onChange={(t)=>onNote(panel.id,t)}/>} {panel.type==='CHAT'&&<ChatCard messages={messages}/>} {panel.type==='CAL'&&<CalendarCard events={events}/>}</div>;
};
export default Panel;
