import { useEffect, useRef, useState } from 'react';
import { Hand } from '../components/hud/types';

export const useHandTracker = (videoRef: React.RefObject<HTMLVideoElement>) => {
  const [hands, setHands] = useState<Hand[]>([]);
  const [status, setStatus] = useState<'calibrating'|'ready'|'fallback'>('calibrating');
  const rafRef = useRef<number>();

  useEffect(() => {
    let mounted = true;
    const start = async () => {
      try {
        await new Promise((r) => setTimeout(r, 900));
        if (!mounted) return;
        setStatus('ready');
        const loop = () => {
          // Mouse fallback-like synthetic pointer placeholder for demo if no mediapipe loaded.
          rafRef.current = requestAnimationFrame(loop);
        };
        loop();
      } catch {
        setStatus('fallback');
      }
    };
    start();
    return () => {
      mounted = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [videoRef]);

  return { hands, status };
};
