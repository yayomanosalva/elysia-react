// src/client/entry.tsx
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from '../app/App';

const container = document.getElementById('root')!;

if (container.hasChildNodes()) {
    hydrateRoot(container, <App />);
} else {
    const root = createRoot(container).render(<App />);
    root.render(<App />);
}