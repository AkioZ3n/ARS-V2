import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Configure ElevenLabs widget if agent ID is provided
const elevenLabsWidget = document.getElementById('elevenlabs-widget');
if (elevenLabsWidget && process.env.ELEVENLABS_AGENT_ID) {
  elevenLabsWidget.setAttribute('agent-id', process.env.ELEVENLABS_AGENT_ID);
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);