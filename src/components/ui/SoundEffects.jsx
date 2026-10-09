import { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import styles from './SoundEffects.module.css';

export function SoundEffects() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('site_sound');
      if (stored !== null) {
        setSoundEnabled(stored === 'true');
      }
    } catch (e) {
      // Ignore
    }
  }, []);

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    try {
      localStorage.setItem('site_sound', String(nextState));
    } catch (e) {
      // Ignore
    }
  };

  useEffect(() => {
    const playPop = () => {
      if (!soundEnabled) return;
      
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        // Sweep ~520Hz -> ~880Hz over 90ms
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(880, t + 0.09);

        // Gain envelope peaking ≈0.05–0.08
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.06, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + 0.15);
      } catch (e) {
        // Silently fail if audio context is blocked
      }
    };

    const handleInteract = (e) => {
      const target = e.target.closest('a, button, [role="button"], summary, .projectCard');
      if (target) {
        if (e.type === 'click') {
          playPop();
        } else if (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' ')) {
          playPop();
        }
      }
    };

    window.addEventListener('click', handleInteract, { capture: true, passive: true });
    window.addEventListener('keydown', handleInteract, { capture: true, passive: true });

    return () => {
      window.removeEventListener('click', handleInteract, { capture: true });
      window.removeEventListener('keydown', handleInteract, { capture: true });
    };
  }, [soundEnabled]);

  return (
    <button
      className={styles.soundToggle}
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label="Sound effects on/off"
      title="Toggle sound effects"
    >
      {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
}
