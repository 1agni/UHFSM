export type HandPose = 'pinch' | 'point' | 'open';

export type PanelType = 'STAT' | 'CLOCK' | 'SYS' | 'NOTE' | 'CHAT' | 'CAL';

export interface CalendarEvent { id: string; title: string; date: string; time?: string }
export interface ChatMessage { id: string; role: 'user'|'agent'; text: string; markdown?: boolean }

export interface PanelData {
  id: string;
  type: PanelType;
  x: number; y: number; w: number; h: number;
  title?: string; value?: string; text?: string;
}

export interface Hand {
  id: string;
  pose: HandPose;
  pinchPoint?: {x:number;y:number};
  pointPoint?: {x:number;y:number};
}
