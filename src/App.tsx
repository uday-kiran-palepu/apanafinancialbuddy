// import { useState } from 'react';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import HomePage from './pages/HomePage';
// import ServicesPage from './pages/ServicesPage';
// import ContactPage from './pages/ContactPage';

// export default function App() {
//   const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'contact'>('home');

//   const renderPage = () => {
//     switch (currentPage) {
//       case 'services':
//         return <ServicesPage onNavigate={setCurrentPage} />;
//       case 'contact':
//         return <ContactPage onNavigate={setCurrentPage} />;
//       default:
//         return <HomePage onNavigate={setCurrentPage} />;
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
//       <main className="flex-1">
//         {renderPage()}
//       </main>

//     <Footer onNavigate={setCurrentPage} />
//     </div>
//   );
// }

// src/App.tsx
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'contact'>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage onNavigate={setCurrentPage} />;
      case 'contact':
        return <ContactPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import HomePage from './pages/HomePage';
// import ServicesPage from './pages/ServicesPage';
// import ContactPage from './pages/ContactPage';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/services" element={<ServicesPage />} />
//         <Route path="/contact" element={<ContactPage />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;