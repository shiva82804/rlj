import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Homepage from './assets/components/Homepage';
import About from './assets/components/About';
import Contact from './assets/components/Contact';
import DataFetch from './assets/components/DataFetch';
import Students from './assets/components/DataFetch';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();

export default function App() { 
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <div>
                    <h1>Hello, React Router!</h1>
                    <Routes>
                        <Route path="/" element={<Homepage />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/data" element={<DataFetch />} />
                        <Route path="/students" element={<Students />} />
                    </Routes>
                </div>
            </Router>
        </QueryClientProvider>
    );
}