import React from 'react';
import { Card, Button } from 'react-bootstrap';
import placeholderImg from './assets/placeholder.svg';

function Player({ id, name, team, nationality, jerseyNumber, age, image, imageSource, onUpload, onReset }) {
  // Inline styles as requested
  const cardStyle = {
    width: '260px',
    margin: '0.8rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  };

  const imageStyle = {
    height: '260px',
    objectFit: 'cover'
  };

  const infoStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '0.5rem'
  };

  return (
    <Card style={{ ...cardStyle, position: 'relative' }} className="player-card">
      <Card.Img variant="top" src={image} alt={name} style={imageStyle} />

      <div style={{ position: 'absolute', right: 10, top: 10 }}>
        <div
          style={{
            background: imageSource === 'Custom' ? '#6f42c1' : imageSource === 'Local' ? '#0d6efd' : '#0dcaf0',
            color: '#fff',
            padding: '0.25rem 0.6rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 600,
            boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
          }}
        >
          {imageSource}
        </div>
      </div>
      <Card.Body>
        <Card.Title style={{ fontSize: '1.05rem', fontWeight: 700 }}>{name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{team} • {nationality}</Card.Subtitle>

        <div style={infoStyle}>
          <div>
            <div style={{ fontWeight: 600 }}>#{jerseyNumber}</div>
            <div style={{ fontSize: '0.9rem', color: '#555' }}>Age {age}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Button variant="primary" size="sm">View</Button>

            <input
              id={`upload-${id}`}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const f = e.target.files && e.target.files[0];
                if (f && typeof onUpload === 'function') onUpload(f);
                e.target.value = null;
              }}
            />

            <label htmlFor={`upload-${id}`} style={{ margin: 0 }}>
              <Button variant="outline-secondary" size="sm" as="span">Upload</Button>
            </label>

            <Button size="sm" variant="outline-danger" onClick={() => { if (typeof onReset === 'function') onReset(); }}>
              Reset
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

// Default props for Player attributes
Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'Unknown',
  jerseyNumber: '0',
  age: '—',
  image: placeholderImg,
  imageSource: 'Local',
  onUpload: () => {},
  onReset: () => {}
};

export default Player;
