import { useMemo, useState } from 'react';
import { CalendarEvent, ChatMessage } from '../components/hud/types';

export const useJarvis = (
  onAddNote: () => void,
  onDictate: (text: string) => void,
  onReadNote: () => string,
  events: CalendarEvent[],
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>
) => {
  const [connected, setConnected] = useState(false);
  const [mode, setMode] = useState<'OFFLINE'|'LISTENING'|'SPEAKING'>('OFFLINE');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const addMessage = (role:'user'|'agent', text:string) => setMessages((m)=>[...m,{id:crypto.randomUUID(), role, text, markdown:true}]);

  const tools = useMemo(() => ({
    add_note: () => { onAddNote(); return 'Note added'; },
    dictate_to_note: ({ text }: { text: string }) => { onDictate(text); return 'Dictated'; },
    read_active_note: () => onReadNote(),
    add_event: ({ title, date, time }: { title: string; date?: string; time?: string }) => {
      const d = date || new Date().toISOString().slice(0, 10);
      setEvents((e) => [...e, { id: crypto.randomUUID(), title, date: d, time }]);
      return `Event ${title} added`;
    },
    remove_event: ({ title, date }: { title: string; date?: string }) => {
      setEvents((e) => e.filter((x) => !(x.title === title && (!date || x.date === date))));
      return `Removed ${title}`;
    },
    list_events: ({ date }: { date?: string }) => events.filter((e) => !date || e.date === date)
  }), [events, onAddNote, onDictate, onReadNote, setEvents]);

  const toggle = async () => {
    if (!connected) {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setConnected(true); setMode('LISTENING');
      addMessage('agent', 'JARVIS online. Awaiting command.');
    } else {
      setConnected(false); setMode('OFFLINE');
    }
  };

  return { connected, mode, messages, toggle, setMode, addMessage, tools };
};
