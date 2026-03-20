import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n';
import Home from './pages/Home';
import Inscription from './pages/Inscription';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
    return (
        <I18nProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/inscription-2027" element={<Inscription />} />
                </Routes>
                <WhatsAppFloat />
            </Router>
        </I18nProvider>
    );
}

export default App;

