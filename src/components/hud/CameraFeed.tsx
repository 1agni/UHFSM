import React, { useEffect } from 'react';

const CameraFeed: React.FC<{ videoRef: React.RefObject<HTMLVideoElement> }> = ({ videoRef }) => {
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      if (videoRef.current) videoRef.current.srcObject = stream;
    }).catch(() => undefined);
  }, [videoRef]);

  return <video ref={videoRef} autoPlay playsInline muted className="hud-video" />;
};

export default CameraFeed;
