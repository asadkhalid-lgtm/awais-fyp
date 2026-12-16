import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Chatbot from './components/Chatbot.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Home from './components/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Degree from './pages/Degree.jsx';
import Rules from './pages/Rules.jsx';
import SignIn from './pages/SignIn.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { useAuth } from './AuthContext.jsx';

function Protected({ children }) {
  const { loggedInUser } = useAuth();
  return loggedInUser ? children : <Navigate to="/sign-in" replace />;
}

export default function App() {
  const { pathname } = useLocation();
  const portal = pathname.startsWith('/dashboard'); // dashboard has its own layout
  return (
    <>
      {!portal && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/degree-programs" element={<Degree />} />
        <Route path="/rules-and-regulations" element={<Rules />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!portal && <Footer />}
      <Chatbot />
      <WhatsAppButton />
    </>
  );
}