import React, { useState, useEffect } from 'react';
import Player from './Player';
import players from './players';

function PlayersList() {
  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  // persist the chosen image source ('local' | 'remote') in localStorage
  const [useLocal, setUseLocal] = useState(() => {
    try {
      const stored = localStorage.getItem('imageSource');
      return stored ? stored === 'local' : true;
    } catch (e) {
      return true;
    }
  });

  // custom images per-player stored as { [playerId]: dataUrl }
  const [customImages, setCustomImages] = useState(() => {
    try {
      const stored = localStorage.getItem('customImages');
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      return {};
    }
  });

  // keep imageSource selection persisted
  useEffect(() => {
    try { localStorage.setItem('imageSource', useLocal ? 'local' : 'remote'); } catch (e) {}
  }, [useLocal]);

  // persist customImages whenever they change
  useEffect(() => {
    try { localStorage.setItem('customImages', JSON.stringify(customImages)); } catch (e) {}
  }, [customImages]);

  return (
    <div>
      <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
        <p style={{ color: '#6c757d' }}>A small roster of creative FIFA-style player cards.</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => setUseLocal(true)}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '6px',
              border: useLocal ? 'none' : '1px solid #cfcfcf',
              background: useLocal ? '#0d6efd' : 'transparent',
              color: useLocal ? '#fff' : '#333',
              cursor: 'pointer'
            }}
          >
            Local images
          </button>

          <button
            onClick={() => setUseLocal(false)}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '6px',
              border: !useLocal ? 'none' : '1px solid #cfcfcf',
              background: !useLocal ? '#0d6efd' : 'transparent',
              color: !useLocal ? '#fff' : '#333',
              cursor: 'pointer'
            }}
          >
            Remote images
          </button>
        </div>

      </div>
      <div style={listStyle}>
        {players.map((p, idx) => {
          // choose which image to pass based on preference OR custom if set
          const custom = customImages[p.id];
          let imageToUse = custom || (useLocal ? p.image : p.remoteImage || p.image);
          const sourceLabel = custom ? 'Custom' : (useLocal ? 'Local' : 'Remote');

          return (
            <Player
              key={`${p.id}-${idx}`}
              {...p}
              image={imageToUse}
              imageSource={sourceLabel}
              onUpload={(file) => {
                // read file as data URL and save
                const reader = new FileReader();
                reader.onload = (e) => {
                  setCustomImages((prev) => ({ ...prev, [p.id]: e.target.result }));
                };
                reader.readAsDataURL(file);
              }}
              onReset={() => {
                setCustomImages((prev) => {
                  const copy = { ...prev };
                  delete copy[p.id];
                  return copy;
                });
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default PlayersList;
