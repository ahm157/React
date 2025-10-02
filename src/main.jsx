import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import '@genetec/gelato/dist/gelato/gelato.css';
import { GenDesignSystemProvider, defineCustomElements } from '@genetec/gelato-react';

defineCustomElements();

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <GenDesignSystemProvider useTopLevelStyles={true}>
      <App />
    </GenDesignSystemProvider>
  </StrictMode>
);
