'use client';
import { useEffect, useRef } from 'react';

export default function EnergyCompanionPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (
        event.data &&
        event.data.type === 'preventivatoreHeight' &&
        iframeRef.current
      ) {
        iframeRef.current.style.height = event.data.height + 'px';
      }
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        left: 0,
        top: 0,
        width: '100%',
        minHeight: 'calc(100vh - 56px)',
        margin: 0,
        padding: 0,
        overflow: 'visible',
        background: 'transparent',
      }}
    >
      <iframe
        ref={iframeRef}
        src="/preventivatore/index.html"
        title="Preventivatore"
        style={{
          width: '100%',
          minHeight: 'calc(100vh - 56px)',
          border: 'none',
          margin: 0,
          padding: 0,
          overflow: 'visible',
          display: 'block',
          background: 'transparent',
        }}
        scrolling="no"
      />
    </div>
  );
} 