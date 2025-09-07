import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const LoadingIndicator = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontFamily: "'Cinzel Decorative', cursive",
    fontSize: '2rem',
    color: '#44403c', /* text-stone-700 */
    backgroundColor: '#fef3c7', /* bg-amber-100 */
  }}>
    Loading Da Vinci's Workshop...
  </div>
);


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Suspense fallback={<LoadingIndicator />}>
      <App />
    </Suspense>
  </React.StrictMode>
);