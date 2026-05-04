export const distance = (a:{x:number;y:number}, b:{x:number;y:number}) => Math.hypot(a.x-b.x,a.y-b.y);
export const isPinching = (thumb:{x:number;y:number}, index:{x:number;y:number}, handSize:number) => distance(thumb,index) < handSize * 0.2;
export const pinchMidpoint = (thumb:{x:number;y:number}, index:{x:number;y:number}) => ({x:(thumb.x+index.x)/2,y:(thumb.y+index.y)/2});
export const indexFingertip = (index:{x:number;y:number}) => index;
export const classifyPose = (isPinch:boolean, isPoint:boolean) => (isPinch ? 'pinch' : isPoint ? 'point' : 'open');
