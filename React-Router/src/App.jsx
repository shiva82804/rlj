import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Homepage from './assets/components/Homepage';
import About from './assets/components/About';
import Contact from './assets/components/Contact';
export default function App() { 
    return (
        <Router>
            <div>
                <h1>Hello, React Router!</h1>
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </Router>
    );
}