// main.jsx
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/styles.css';

const container = document.getElementById('root');
const root = createRoot(container); // Create a root.

root.render(<App />); // Render your application.