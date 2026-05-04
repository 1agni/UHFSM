import React from 'react';
const msgs = ['NEURAL LINK STABLE','RETICLE LOCK ACQUIRED','VOICE CHANNEL ENCRYPTED'];
const HudOverlay: React.FC<{ fps:number }> = ({ fps }) => (
  <>
    <div className="hud-vignette" />
    <div className="hud-corners" />
    <div className="hud-sweep" />
    <div className="hud-status">ONLINE<br/>TRACKING<br/>FPS {fps}</div>
    <div className="hud-ticker">{msgs[Math.floor(Date.now()/2000)%msgs.length]}</div>
  </>
);
export default HudOverlay;
