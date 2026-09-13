import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ProcurementProvider } from './context/ProcurementContext';
import { LanguageProvider } from './context/LanguageContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      <ProcurementProvider>
        <App />
      </ProcurementProvider>
    </LanguageProvider>
  </React.StrictMode>,
);
