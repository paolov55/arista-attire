'use client';
import { useState } from 'react';
import ApplyModal from './ApplyModal';

const POSITIONS = [
  { key: 'Senior Buyer', value: 'New York · Full time' },
  { key: 'Client Relations Advisor', value: 'London · Full time' },
  { key: 'Visual Merchandiser', value: 'Milan · Full time' },
  { key: 'E-commerce Developer', value: 'Remote · Full time' },
];

export default function CareersSection() {
  const [applying, setApplying] = useState(null);

  return (
    <>
      <div className="info-sec">
        <h2>Open positions</h2>
        <div className="info-list">
          {POSITIONS.map(pos => (
            <div key={pos.key} className="info-row careers-row">
              <div className="info-k">{pos.key}</div>
              <div className="info-v">{pos.value}</div>
              <button className="btn-ghost careers-apply-btn" onClick={() => setApplying(pos)}>Apply</button>
            </div>
          ))}
        </div>
      </div>

      {applying && (
        <ApplyModal
          position={applying.key}
          location={applying.value}
          onClose={() => setApplying(null)}
        />
      )}
    </>
  );
}
