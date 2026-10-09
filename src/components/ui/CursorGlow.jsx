import { useEffect, useRef } from 'react';
import './CursorGlow.css';

export function CursorGlow() {
  const containerRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = !isFinePointer;
    
    if (isReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;
    
    const bgGradient = 'radial-gradient(circle, rgba(223,168,176,.50) 0%, rgba(223,168,176,.28) 35%, rgba(223,168,176,.10) 60%, rgba(223,168,176,0) 72%)';
    
    // Main Glow
    let glow = null;
    if (!isTouch) {
        glow = document.createElement('div');
        glow.className = 'cursor-glow-main';
        glow.style.background = bgGradient;
        glow.style.opacity = '0';
        container.appendChild(glow);
    }
    
    // Puffs pool
    const PUFF_COUNT = 12;
    const puffPool = [];
    if (!isTouch) {
        for (let i = 0; i < PUFF_COUNT; i++) {
            const p = document.createElement('div');
            p.className = 'cursor-puff';
            p.style.background = bgGradient;
            p.style.opacity = '0';
            container.appendChild(p);
            puffPool.push({ el: p, active: false, start: 0, x: 0, y: 0 });
        }
    }
    
    // Ring pool
    const RING_COUNT = 3;
    const ringPool = [];
    for (let i = 0; i < RING_COUNT; i++) {
        const r = document.createElement('div');
        r.className = 'cursor-ring';
        r.style.background = bgGradient;
        r.style.opacity = '0';
        container.appendChild(r);
        ringPool.push({ el: r, active: false, start: 0, x: 0, y: 0 });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    let glowX = -1000;
    let glowY = -1000;
    let isHovering = false;
    let isVisible = false;
    let lastMove = 0;
    let lastPuffX = -1000;
    let lastPuffY = -1000;
    let lastPuffTime = 0;
    let rAF;

    const handleMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        lastMove = performance.now();
        isVisible = true;
        
        const target = e.target.closest('a, button, [role="button"], summary, .projectCard');
        isHovering = !!target;
        
        if (!rAF) rAF = requestAnimationFrame(loop);
    };
    
    const handleMouseLeave = () => {
        isVisible = false;
    };

    const handleClick = (e) => {
        const target = e.target.closest('a, button, [role="button"], summary, .projectCard');
        if (target) {
            spawnRing(e.clientX, e.clientY);
            if (!rAF) rAF = requestAnimationFrame(loop);
        }
    };

    const spawnPuff = (x, y, now) => {
        const puff = puffPool.find(p => !p.active);
        if (puff) {
            puff.active = true;
            puff.start = now;
            puff.x = x;
            puff.y = y;
        }
    };

    const spawnRing = (x, y) => {
        const ring = ringPool.find(r => !r.active);
        if (ring) {
            ring.active = true;
            ring.start = performance.now();
            ring.x = x;
            ring.y = y;
        }
    };

    const loop = (time) => {
        let activeElements = 0;

        if (!isTouch && glow) {
            const idleTime = time - lastMove;
            if (idleTime > 1500) {
                isVisible = false;
            }
            
            // Lerp towards mouse (0.2 per frame)
            if (glowX === -1000) {
                glowX = mouseX;
                glowY = mouseY;
            } else {
                glowX += (mouseX - glowX) * 0.2;
                glowY += (mouseY - glowY) * 0.2;
            }
            
            const scale = isHovering ? 1.25 : 1;
            const targetOpacity = isVisible ? 1 : 0;
            
            const currentOpacity = parseFloat(glow.style.opacity || '0');
            let newOpacity = currentOpacity + (targetOpacity - currentOpacity) * 0.1;
            if (Math.abs(targetOpacity - newOpacity) < 0.01) newOpacity = targetOpacity;
            
            glow.style.transform = `translate3d(calc(${glowX}px - 50%), calc(${glowY}px - 50%), 0) scale(${scale})`;
            glow.style.opacity = newOpacity;
            
            if (newOpacity > 0.01) activeElements++;
            
            // Trail Puffs
            if (isVisible && newOpacity > 0.5) {
                const dist = Math.hypot(glowX - lastPuffX, glowY - lastPuffY);
                if (dist > 40 || time - lastPuffTime > 50) {
                    spawnPuff(glowX, glowY, time);
                    lastPuffX = glowX;
                    lastPuffY = glowY;
                    lastPuffTime = time;
                }
            }
            
            puffPool.forEach(p => {
                if (p.active) {
                    activeElements++;
                    const age = time - p.start;
                    const progress = age / 700;
                    if (progress >= 1) {
                        p.active = false;
                        p.el.style.opacity = 0;
                    } else {
                        const s = 1 + progress * 0.4; // 1 -> 1.4
                        const o = 0.35 * (1 - progress);
                        p.el.style.transform = `translate3d(calc(${p.x}px - 50%), calc(${p.y}px - 50%), 0) scale(${s})`;
                        p.el.style.opacity = o;
                    }
                }
            });
        }
        
        // Rings
        ringPool.forEach(r => {
            if (r.active) {
                activeElements++;
                const age = time - r.start;
                const progress = age / 500;
                if (progress >= 1) {
                    r.active = false;
                    r.el.style.opacity = 0;
                } else {
                    const s = 0.285 + progress * (1 - 0.285); // ≈ 40px -> 140px scale
                    const o = 0.45 * (1 - progress);
                    r.el.style.transform = `translate3d(calc(${r.x}px - 50%), calc(${r.y}px - 50%), 0) scale(${s})`;
                    r.el.style.opacity = o;
                }
            }
        });

        if (activeElements > 0) {
            rAF = requestAnimationFrame(loop);
        } else {
            rAF = null;
        }
    };

    if (!isTouch) {
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }
    window.addEventListener('click', handleClick, { passive: true });
    
    const handleVisibility = () => {
        if (document.hidden && rAF) {
            cancelAnimationFrame(rAF);
            rAF = null;
            isVisible = false;
            if (glow) glow.style.opacity = '0';
        }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
        document.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('click', handleClick);
        document.removeEventListener('visibilitychange', handleVisibility);
        if (rAF) cancelAnimationFrame(rAF);
        if (container) container.innerHTML = ''; // Clean up DOM elements
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-fx="cursor"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  );
}
