import React from 'react';
import { ChatMessage } from '../types';
export default ({messages}:{messages:ChatMessage[]}) => <div>{messages.map((m)=><div key={m.id}><b>{m.role}:</b> {m.text}</div>)}</div>;
