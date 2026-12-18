import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ResumeSheet} from './components/ResumeSheet.tsx';
import './index.css';

// `?print=resume` renders only the resume pages — used to export the downloadable PDF.
const printResume = new URLSearchParams(window.location.search).get('print') === 'resume';
if (printResume) document.documentElement.classList.add('resume-print-only');

createRoot(document.getElementById('root')!).render(printResume ? <ResumeSheet /> : <App />);
