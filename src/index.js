// index.js
// Entry point of the React app.

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Semantic UI CSS — must be imported here for Semantic UI components to work
import 'semantic-ui-css/semantic.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //<React.StrictMode>
    <App />
  //</React.StrictMode>

  
);