import React from 'react';

function App() {
  return (
    <div style={{ width: '300px', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2 style={{ color: '#4285f4' }}>ReviewRefiner AI</h2>
      <p>Status: <b>Active</b></p>
      <hr />
      <p style={{ fontSize: '12px', color: '#666' }}>
        Go to <b>Google Maps</b>, open a restaurant, and look for the blue filter bar above the reviews.
      </p>
      <button 
        onClick={() => window.open('https://aistudio.google.com/')}
        style={{ width: '100%', padding: '8px', cursor: 'pointer' }}
      >
        Update Gemini API Key
      </button>
    </div>
  );
}

export default App;