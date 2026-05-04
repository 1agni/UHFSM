import React from 'react';
import { Hand } from './types';
const HandCursors: React.FC<{hands:Hand[]}> = ({ hands }) => <>{hands.map((h)=><div key={h.id} className={`hand-cursor ${h.pose}`} style={{left:`${(h.pinchPoint||h.pointPoint)?.x||0}px`, top:`${(h.pinchPoint||h.pointPoint)?.y||0}px`}} />)}</>;
export default HandCursors;
