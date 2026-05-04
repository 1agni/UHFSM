import React from 'react';
import { CalendarEvent } from '../types';
export default ({events}:{events:CalendarEvent[]}) => <div><h4>CALENDAR</h4>{events.map((e)=><div key={e.id}>{e.date} {e.time||''} — {e.title}</div>)}</div>;
